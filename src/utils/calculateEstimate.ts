import {
  COMPLEXITY_OPTIONS,
  DELIVERY_ZONES,
  LIGHTING_OPTIONS,
  PRICING_RATES,
  VENUE_SIZE_PRESETS,
} from '../data/pricingConfig';
import {
  EstimateLineItem,
  EstimateResult,
  EstimatorInput,
  LightingStyleId,
} from '../types/luceme';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: PRICING_RATES.currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function generateEstimateReference(seed?: string): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = seed
    ? seed.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 4).padEnd(4, 'X')
    : Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LUC-${y}${m}${d}-${suffix}`;
}

export function resolveVenueArea(input: EstimatorInput): {
  isValidArea: boolean;
  areaError: string | null;
  effectiveAreaSqFt: number;
  areaSourceLabel: string;
} {
  if (input.sizeMode === 'category') {
    const preset = VENUE_SIZE_PRESETS.find((item) => item.id === input.sizeTier);
    const area = preset ? preset.representativeSqFt : 500;
    return {
      isValidArea: true,
      areaError: null,
      effectiveAreaSqFt: area,
      areaSourceLabel: preset
        ? `${preset.label} (${preset.rangeLabel}) · Illustrative area: ${area.toLocaleString()} sq. ft.`
        : `${area.toLocaleString()} sq. ft.`,
    };
  }

  const trimmed = input.customAreaSqFt.trim();
  if (!trimmed) {
    return {
      isValidArea: false,
      areaError: 'Please enter a venue area in square feet (e.g., 300), or choose a size category.',
      effectiveAreaSqFt: 0,
      areaSourceLabel: 'Custom dimensions pending',
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return {
      isValidArea: false,
      areaError: 'Venue area must be a positive number greater than 0 sq. ft.',
      effectiveAreaSqFt: 0,
      areaSourceLabel: 'Invalid area entered',
    };
  }

  if (parsed > 100000) {
    return {
      isValidArea: false,
      areaError: 'For venues larger than 100,000 sq. ft., please select Custom review or enter a valid floor area.',
      effectiveAreaSqFt: 0,
      areaSourceLabel: 'Area exceeds prototype cap',
    };
  }

  return {
    isValidArea: true,
    areaError: null,
    effectiveAreaSqFt: parsed,
    areaSourceLabel: `Entered venue area: ${parsed.toLocaleString()} sq. ft.`,
  };
}

/**
 * Rule-based quotation estimator.
 * Formula:
 *   Subtotal = Base Package + (Venue Area × Area Rate) + Lighting Add-ons + Installation + Dismantling + Delivery
 *   Contingency = Subtotal × 0.10
 *   Indicative Midpoint = Subtotal × 1.10
 *   Estimated Low = Indicative Midpoint × 0.90
 *   Estimated High = Indicative Midpoint × 1.10
 */
export function calculateEstimate(
  input: EstimatorInput,
  referenceNumber: string
): EstimateResult {
  const areaResolution = resolveVenueArea(input);
  const lineItems: EstimateLineItem[] = [];
  const manualReviewReasons: string[] = [];

  // 1. Base Package
  const complexityConfig =
    COMPLEXITY_OPTIONS.find((item) => item.id === input.complexity) ??
    COMPLEXITY_OPTIONS[1];

  lineItems.push({
    id: `package-${complexityConfig.id}`,
    label: `${complexityConfig.label} Decoration Package`,
    detail: 'Illustrative base package rate',
    amount: complexityConfig.basePackagePrice,
  });

  // 2. Venue Area Charge
  const areaCost = areaResolution.isValidArea
    ? areaResolution.effectiveAreaSqFt * PRICING_RATES.areaRatePerSqFt
    : 0;

  lineItems.push({
    id: 'venue-area',
    label: 'Venue Area Allocation',
    detail: areaResolution.isValidArea
      ? `${areaResolution.effectiveAreaSqFt.toLocaleString()} sq. ft. × $${PRICING_RATES.areaRatePerSqFt.toFixed(2)}/sq. ft.`
      : 'Awaiting valid venue area',
    amount: areaCost,
  });

  // 3. Lighting Styles (Deduplicate so each selected style is counted at most once)
  const uniqueLighting = Array.from(new Set<LightingStyleId>(input.selectedLighting));
  const safeChandelierUnits = Math.max(
    1,
    Math.min(20, Math.floor(Number(input.chandelierUnits) || 1))
  );

  for (const styleId of uniqueLighting) {
    const option = LIGHTING_OPTIONS.find((item) => item.id === styleId);
    if (!option) continue;

    if (option.requiresManualReview || option.illustrativePrice === null) {
      manualReviewReasons.push(`${option.label} requires custom design scoping.`);
      lineItems.push({
        id: `lighting-${option.id}`,
        label: option.label,
        detail: 'Requires manual review',
        amount: null,
        manualReview: true,
      });
    } else if (option.id === 'chandeliers') {
      const chandelierTotal = option.illustrativePrice * safeChandelierUnits;
      lineItems.push({
        id: `lighting-${option.id}`,
        label: `${option.label}${safeChandelierUnits > 1 ? ` (×${safeChandelierUnits})` : ''}`,
        detail: `${safeChandelierUnits} unit/package × $${option.illustrativePrice}`,
        amount: chandelierTotal,
      });
    } else {
      lineItems.push({
        id: `lighting-${option.id}`,
        label: option.label,
        detail: 'Illustrative lighting addition',
        amount: option.illustrativePrice,
      });
    }
  }

  // 4. Installation (matches selected complexity tier)
  if (input.includeInstallation) {
    lineItems.push({
      id: 'service-installation',
      label: `Installation (${complexityConfig.label})`,
      detail: 'On-site rigging, mounting & testing',
      amount: complexityConfig.installationPrice,
    });
  }

  // 5. Dismantling
  if (input.includeDismantling) {
    lineItems.push({
      id: 'service-dismantling',
      label: 'Dismantling & Strike',
      detail: 'Post-event teardown & pack-out',
      amount: PRICING_RATES.dismantlingPrice,
    });
  }

  // 6. Delivery
  if (input.includeDelivery) {
    const deliveryOption =
      DELIVERY_ZONES.find((z) => z.id === input.deliveryZone) ?? DELIVERY_ZONES[0];
    if (deliveryOption.requiresManualReview || deliveryOption.illustrativePrice === null) {
      manualReviewReasons.push('Custom distance delivery requires logistics calculation.');
      lineItems.push({
        id: 'service-delivery',
        label: `Delivery (${deliveryOption.label})`,
        detail: 'Requires manual review',
        amount: null,
        manualReview: true,
      });
    } else {
      lineItems.push({
        id: 'service-delivery',
        label: `Delivery (${deliveryOption.label})`,
        detail: deliveryOption.description,
        amount: deliveryOption.illustrativePrice,
      });
    }
  }

  // 7. Customized decoration flag
  if (input.includeCustomizedDecoration) {
    manualReviewReasons.push('Customized decoration add-on requires manual quotation.');
    lineItems.push({
      id: 'service-custom-deco',
      label: 'Customized Decoration',
      detail: 'Requires manual review',
      amount: null,
      manualReview: true,
    });
  }

  const subtotal = lineItems.reduce(
    (sum, item) => sum + (item.amount !== null ? item.amount : 0),
    0
  );
  const contingency = Math.round(subtotal * PRICING_RATES.contingencyRate);
  const indicativeMidpoint = Math.round(subtotal * (1 + PRICING_RATES.contingencyRate));
  const estimatedLow = Math.round(
    indicativeMidpoint * (1 - PRICING_RATES.rangeVariancePercent)
  );
  const estimatedHigh = Math.round(
    indicativeMidpoint * (1 + PRICING_RATES.rangeVariancePercent)
  );

  return {
    referenceNumber,
    isValidArea: areaResolution.isValidArea,
    areaError: areaResolution.areaError,
    effectiveAreaSqFt: areaResolution.effectiveAreaSqFt,
    areaSourceLabel: areaResolution.areaSourceLabel,
    lineItems,
    subtotal: Math.round(subtotal),
    contingency,
    indicativeMidpoint,
    estimatedLow,
    estimatedHigh,
    requiresManualReview: manualReviewReasons.length > 0,
    manualReviewReasons,
    disclaimer: PRICING_RATES.estimateDisclaimer,
  };
}
