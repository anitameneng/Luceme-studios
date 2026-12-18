import { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Image as ImageIcon,
  LampCeiling,
  Lightbulb,
  Sliders,
  Sparkles,
  Spotlight,
  Sun,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import {
  COMPLEXITY_OPTIONS,
  DELIVERY_ZONES,
  EVENT_TYPES,
  LIGHTING_OPTIONS,
  PRICING_RATES,
  VENUE_SIZE_PRESETS,
} from '../data/pricingConfig';
import {
  ComplexityLevel,
  DeliveryZoneId,
  EstimateResult,
  EstimatorInput,
  EventType,
  LightingStyleId,
  MeasurementConfidence,
  VenueEnvironment,
} from '../types/luceme';
import { recordEstimatorStart } from '../utils/analytics';
import { formatCurrency } from '../utils/calculateEstimate';
import { readFileAsVenuePhoto, validateVenuePhotoFile } from '../utils/validation';
import { EstimateSummary } from './EstimateSummary';

interface EstimatorProps {
  input: EstimatorInput;
  estimate: EstimateResult;
  inspirationBanner: string | null;
  onDismissInspirationBanner: () => void;
  onChangeInput: (updater: (prev: EstimatorInput) => EstimatorInput) => void;
  onRequestQuotation: () => void;
}

function getLightingIcon(id: LightingStyleId) {
  switch (id) {
    case 'led_uplighting':
      return <Sun className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    case 'fairy_string':
      return <Sparkles className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    case 'chandeliers':
      return <LampCeiling className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    case 'ceiling_lighting':
      return <Lightbulb className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    case 'outdoor_string':
      return <Wand2 className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    case 'stage_lighting':
      return <Spotlight className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
    default:
      return <Sliders className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />;
  }
}

export function Estimator({
  input,
  estimate,
  inspirationBanner,
  onDismissInspirationBanner,
  onChangeInput,
  onRequestQuotation,
}: EstimatorProps) {
  const [hasTrackedStart, setHasTrackedStart] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [lengthFt, setLengthFt] = useState('');
  const [widthFt, setWidthFt] = useState('');
  const [showAreaRequiredAlert, setShowAreaRequiredAlert] = useState(false);

  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const markEstimatorActive = () => {
    if (!hasTrackedStart) {
      recordEstimatorStart();
      setHasTrackedStart(true);
    }
  };

  const updateField = <K extends keyof EstimatorInput>(
    field: K,
    value: EstimatorInput[K]
  ) => {
    markEstimatorActive();
    if (field === 'customAreaSqFt' || field === 'sizeMode' || field === 'sizeTier') {
      setShowAreaRequiredAlert(false);
    }
    onChangeInput((prev) => ({ ...prev, [field]: value }));
  };

  const toggleLightingStyle = (styleId: LightingStyleId) => {
    markEstimatorActive();
    onChangeInput((prev) => {
      const exists = prev.selectedLighting.includes(styleId);
      const next = exists
        ? prev.selectedLighting.filter((id) => id !== styleId)
        : [...prev.selectedLighting, styleId];
      return { ...prev, selectedLighting: next };
    });
  };

  const handleApplyLengthWidth = () => {
    markEstimatorActive();
    const l = Number(lengthFt);
    const w = Number(widthFt);
    if (!Number.isFinite(l) || !Number.isFinite(w) || l <= 0 || w <= 0) {
      return;
    }
    const computed = Math.round(l * w);
    onChangeInput((prev) => ({
      ...prev,
      sizeMode: 'custom',
      customAreaSqFt: String(computed),
    }));
    setShowAreaRequiredAlert(false);
  };

  const handlePhotoUpload = async (file: File | undefined) => {
    if (!file) return;
    markEstimatorActive();
    setPhotoError(null);
    const check = validateVenuePhotoFile(file);
    if (!check.valid) {
      setPhotoError(check.error ?? 'Invalid photograph.');
      return;
    }
    try {
      const photo = await readFileAsVenuePhoto(file);
      onChangeInput((prev) => ({ ...prev, venuePhoto: photo }));
    } catch {
      setPhotoError('Unable to load image preview. Please try another file.');
    }
  };

  const handleEditProject = () => {
    step1Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRequestQuotationClick = () => {
    if (!estimate.isValidArea) {
      setShowAreaRequiredAlert(true);
      step2Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowAreaRequiredAlert(false);
    onRequestQuotation();
  };

  const activeComplexity =
    COMPLEXITY_OPTIONS.find((c) => c.id === input.complexity) ?? COMPLEXITY_OPTIONS[1];

  return (
    <section id="estimator" className="bg-[#0B0B0E] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
            Interactive Quotation Estimator
          </p>
          <h2
            className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Configure Your Event &amp; Preliminary Estimate
          </h2>
          <p className="text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
            Complete the configuration steps below to generate a transparent, rule-based
            preliminary price range using our illustrative demonstration rates.
          </p>
        </div>

        {/* Inspiration applied feedback */}
        {inspirationBanner && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-4 rounded-sm border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 px-4 py-3 text-sm text-[#E7CCA0]"
          >
            <span>{inspirationBanner}</span>
            <button
              type="button"
              onClick={onDismissInspirationBanner}
              className="text-xs font-semibold uppercase tracking-wider text-[#F5F2EB] hover:text-[#D4AF6A] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main 12-Column Split: Steps 1-6 (7 cols) + Step 7 Live Summary (5 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-7">
            {/* STEP 1: EVENT INFORMATION */}
            <div
              ref={step1Ref}
              className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7"
            >
              <div className="border-b border-[#F5F2EB]/10 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                  Step 1
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                  Event Information
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="est-event-type"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Event Type <span className="text-[#D4AF6A]">*</span>
                  </label>
                  <select
                    id="est-event-type"
                    value={input.eventType}
                    onChange={(e) => updateField('eventType', e.target.value as EventType)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] focus:border-[#D4AF6A]"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="est-event-date"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Event Date <span className="text-[#D4AF6A]">*</span>
                  </label>
                  <input
                    id="est-event-date"
                    type="date"
                    value={input.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] focus:border-[#D4AF6A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="est-venue-city"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Venue City or Location <span className="text-[#D4AF6A]">*</span>
                  </label>
                  <input
                    id="est-venue-city"
                    type="text"
                    placeholder="e.g., Downtown Austin, TX"
                    value={input.venueCity}
                    onChange={(e) => updateField('venueCity', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50 focus:border-[#D4AF6A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="est-venue-name"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Venue Name <span className="text-[#B8B2A6]/70">(optional)</span>
                  </label>
                  <input
                    id="est-venue-name"
                    type="text"
                    placeholder="e.g., The Conservatory Hall"
                    value={input.venueName}
                    onChange={(e) => updateField('venueName', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50 focus:border-[#D4AF6A]"
                  />
                </div>

                <div className="sm:col-span-2 sm:max-w-xs">
                  <label
                    htmlFor="est-guests"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Estimated Number of Guests{' '}
                    <span className="text-[#B8B2A6]/70">(optional)</span>
                  </label>
                  <input
                    id="est-guests"
                    type="number"
                    min={1}
                    placeholder="e.g., 120"
                    value={input.guestCount}
                    onChange={(e) => updateField('guestCount', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50 focus:border-[#D4AF6A]"
                  />
                </div>
              </div>
            </div>

            {/* STEP 2: VENUE DIMENSIONS */}
            <div
              ref={step2Ref}
              className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7"
            >
              <div className="flex flex-col gap-3 border-b border-[#F5F2EB]/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                    Step 2
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                    Venue Dimensions &amp; Environment
                  </h3>
                </div>

                {/* Toggle between Size Category and Exact Dimensions */}
                <div
                  role="group"
                  aria-label="Venue size input mode"
                  className="inline-flex rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] p-1"
                >
                  <button
                    type="button"
                    onClick={() => updateField('sizeMode', 'custom')}
                    className={`min-h-[36px] rounded-sm px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      input.sizeMode === 'custom'
                        ? 'bg-[#D4AF6A] text-[#0B0B0E] font-semibold'
                        : 'text-[#B8B2A6] hover:text-[#F5F2EB]'
                    }`}
                  >
                    Enter Sq. Ft.
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('sizeMode', 'category')}
                    className={`min-h-[36px] rounded-sm px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      input.sizeMode === 'category'
                        ? 'bg-[#D4AF6A] text-[#0B0B0E] font-semibold'
                        : 'text-[#B8B2A6] hover:text-[#F5F2EB]'
                    }`}
                  >
                    Size Category
                  </button>
                </div>
              </div>

              {input.sizeMode === 'custom' ? (
                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="est-area-sqft"
                        className="block text-xs font-medium text-[#E3DDD1]"
                      >
                        Venue Area (sq. ft.) <span className="text-[#D4AF6A]">*</span>
                      </label>
                      <input
                        id="est-area-sqft"
                        type="number"
                        min={1}
                        step={10}
                        placeholder="e.g., 300"
                        value={input.customAreaSqFt}
                        aria-invalid={!estimate.isValidArea}
                        onChange={(e) => updateField('customAreaSqFt', e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 font-mono-tabular text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50 focus:border-[#D4AF6A]"
                      />
                      <p className="mt-1 text-[11px] text-[#B8B2A6]">
                        Illustrative area rate: ${PRICING_RATES.areaRatePerSqFt.toFixed(2)} /
                        sq. ft.
                      </p>
                    </div>

                    {/* Optional L × W Helper */}
                    <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#0E0E12] p-3">
                      <p className="text-xs font-medium text-[#E3DDD1]">
                        Quick Length × Width Helper (ft)
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          aria-label="Venue length in feet"
                          placeholder="Length"
                          value={lengthFt}
                          onChange={(e) => setLengthFt(e.target.value)}
                          className="min-h-[38px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#131318] px-2.5 text-xs text-[#F5F2EB]"
                        />
                        <span className="text-xs text-[#B8B2A6]">×</span>
                        <input
                          type="number"
                          min={1}
                          aria-label="Venue width in feet"
                          placeholder="Width"
                          value={widthFt}
                          onChange={(e) => setWidthFt(e.target.value)}
                          className="min-h-[38px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#131318] px-2.5 text-xs text-[#F5F2EB]"
                        />
                        <button
                          type="button"
                          onClick={handleApplyLengthWidth}
                          className="min-h-[38px] shrink-0 rounded-sm border border-[#D4AF6A]/40 px-3 text-xs font-medium text-[#E7CCA0] hover:bg-[#D4AF6A] hover:text-[#0B0B0E] transition-colors cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </div>

                  {(!estimate.isValidArea || showAreaRequiredAlert) && estimate.areaError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-sm border border-amber-400/35 bg-amber-400/10 p-3 text-xs text-amber-200"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />
                      <span>{estimate.areaError}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {VENUE_SIZE_PRESETS.map((preset) => {
                      const active = input.sizeTier === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => updateField('sizeTier', preset.id)}
                          className={`flex flex-col items-start rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#D4AF6A] bg-[#D4AF6A]/10'
                              : 'border-[#F5F2EB]/12 bg-[#0E0E12] hover:border-[#F5F2EB]/30'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="text-sm font-semibold text-[#F5F2EB]">
                              {preset.label}
                            </span>
                            <span className="font-mono-tabular text-xs text-[#D4AF6A]">
                              {preset.rangeLabel}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#B8B2A6]">
                            {preset.guidance}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#B8B2A6]">
                    Note: When selecting a size category instead of exact square footage, the
                    calculator uses the documented representative baseline area shown above.
                  </p>
                </div>
              )}

              {/* Additional Dimension Fields */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#F5F2EB]/10 pt-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="est-ceiling-height"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Ceiling Height (ft) <span className="text-[#B8B2A6]/70">(optional)</span>
                  </label>
                  <input
                    id="est-ceiling-height"
                    type="number"
                    min={6}
                    max={100}
                    placeholder="e.g., 14"
                    value={input.ceilingHeightFt}
                    onChange={(e) => updateField('ceilingHeightFt', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#E3DDD1]">Venue Type</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {(['Indoor', 'Outdoor'] as VenueEnvironment[]).map((env) => (
                      <button
                        key={env}
                        type="button"
                        onClick={() => updateField('venueEnvironment', env)}
                        className={`min-h-[44px] rounded-sm border text-xs font-medium transition-colors cursor-pointer ${
                          input.venueEnvironment === env
                            ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#E7CCA0]'
                            : 'border-[#F5F2EB]/15 bg-[#0E0E12] text-[#B8B2A6] hover:text-[#F5F2EB]'
                        }`}
                      >
                        {env}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="est-confidence"
                    className="block text-xs font-medium text-[#E3DDD1]"
                  >
                    Measurement Confidence
                  </label>
                  <select
                    id="est-confidence"
                    value={input.measurementConfidence}
                    onChange={(e) =>
                      updateField(
                        'measurementConfidence',
                        e.target.value as MeasurementConfidence
                      )
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB]"
                  >
                    <option value="Exact">Exact</option>
                    <option value="Approximate">Approximate</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                </div>
              </div>
            </div>

            {/* STEP 3: LIGHTING STYLE */}
            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7">
              <div className="border-b border-[#F5F2EB]/10 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                  Step 3
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                  Lighting Style Selection
                </h3>
                <p className="mt-1 text-xs text-[#B8B2A6]">
                  Select one or more lighting elements. Each selected option is counted once.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {LIGHTING_OPTIONS.map((option) => {
                  const selected = input.selectedLighting.includes(option.id);
                  return (
                    <div
                      key={option.id}
                      className={`rounded-sm border transition-colors ${
                        selected
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/10'
                          : 'border-[#F5F2EB]/12 bg-[#0E0E12] hover:border-[#F5F2EB]/30'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleLightingStyle(option.id)}
                        className="flex w-full items-start gap-3 p-4 text-left cursor-pointer"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#D4AF6A]/25 bg-[#15151C]">
                          {getLightingIcon(option.id)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#F5F2EB]">
                              {option.label}
                            </span>
                            <span className="font-mono-tabular text-xs font-medium text-[#D4AF6A] shrink-0">
                              {option.illustrativePrice !== null
                                ? `+${formatCurrency(option.illustrativePrice)}`
                                : 'Manual Review'}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#B8B2A6]">
                            {option.shortDescription}
                          </p>
                        </div>
                      </button>

                      {/* Chandelier unit selector when Chandeliers is selected */}
                      {option.id === 'chandeliers' && selected && (
                        <div className="flex items-center justify-between border-t border-[#D4AF6A]/25 px-4 py-2.5 text-xs">
                          <label
                            htmlFor="chandelier-units"
                            className="text-[#E3DDD1] font-medium"
                          >
                            Chandelier units / packages ($150 each)
                          </label>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label="Decrease chandelier count"
                              onClick={() =>
                                updateField(
                                  'chandelierUnits',
                                  Math.max(1, input.chandelierUnits - 1)
                                )
                              }
                              className="h-7 w-7 rounded-sm border border-[#F5F2EB]/20 text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
                            >
                              -
                            </button>
                            <span
                              id="chandelier-units"
                              className="font-mono-tabular w-6 text-center font-semibold text-[#F5F2EB]"
                            >
                              {input.chandelierUnits}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase chandelier count"
                              onClick={() =>
                                updateField(
                                  'chandelierUnits',
                                  Math.min(20, input.chandelierUnits + 1)
                                )
                              }
                              className="h-7 w-7 rounded-sm border border-[#F5F2EB]/20 text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STEP 4: DECORATION COMPLEXITY */}
            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7">
              <div className="border-b border-[#F5F2EB]/10 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                  Step 4
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                  Decoration Complexity
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {COMPLEXITY_OPTIONS.map((tier) => {
                  const active = input.complexity === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField('complexity', tier.id as ComplexityLevel)}
                      className={`flex flex-col justify-between rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D4AF6A] bg-[#D4AF6A]/10'
                          : 'border-[#F5F2EB]/12 bg-[#0E0E12] hover:border-[#F5F2EB]/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-lg font-semibold text-[#F5F2EB]">
                            {tier.label}
                          </span>
                          <span className="font-mono-tabular text-sm font-semibold text-[#D4AF6A]">
                            {formatCurrency(tier.basePackagePrice)}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#B8B2A6]">
                          {tier.summary}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-1.5 border-t border-[#F5F2EB]/10 pt-3 text-[11px] text-[#E3DDD1]/85">
                        {tier.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-1.5">
                            <Check className="h-3 w-3 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 5: ADDITIONAL SERVICES */}
            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7">
              <div className="border-b border-[#F5F2EB]/10 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                  Step 5
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                  Additional Services &amp; Logistics
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                {/* Installation */}
                <label className="flex min-h-[52px] items-center justify-between gap-4 rounded-sm border border-[#F5F2EB]/12 bg-[#0E0E12] p-4 cursor-pointer hover:border-[#F5F2EB]/30">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={input.includeInstallation}
                      onChange={(e) =>
                        updateField('includeInstallation', e.target.checked)
                      }
                      className="h-4 w-4 accent-[#D4AF6A]"
                    />
                    <div>
                      <span className="block text-sm font-medium text-[#F5F2EB]">
                        Professional Installation ({activeComplexity.label} Tier)
                      </span>
                      <span className="block text-xs text-[#B8B2A6]">
                        On-site mounting, cable concealment, and dimming calibration.
                      </span>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-medium text-[#D4AF6A] shrink-0">
                    +{formatCurrency(activeComplexity.installationPrice)}
                  </span>
                </label>

                {/* Dismantling */}
                <label className="flex min-h-[52px] items-center justify-between gap-4 rounded-sm border border-[#F5F2EB]/12 bg-[#0E0E12] p-4 cursor-pointer hover:border-[#F5F2EB]/30">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={input.includeDismantling}
                      onChange={(e) =>
                        updateField('includeDismantling', e.target.checked)
                      }
                      className="h-4 w-4 accent-[#D4AF6A]"
                    />
                    <div>
                      <span className="block text-sm font-medium text-[#F5F2EB]">
                        Post-Event Dismantling
                      </span>
                      <span className="block text-xs text-[#B8B2A6]">
                        Scheduled teardown and equipment collection after your event.
                      </span>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-sm font-medium text-[#D4AF6A] shrink-0">
                    +{formatCurrency(PRICING_RATES.dismantlingPrice)}
                  </span>
                </label>

                {/* Delivery */}
                <div className="rounded-sm border border-[#F5F2EB]/12 bg-[#0E0E12] p-4">
                  <label className="flex items-center justify-between gap-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={input.includeDelivery}
                        onChange={(e) => updateField('includeDelivery', e.target.checked)}
                        className="h-4 w-4 accent-[#D4AF6A]"
                      />
                      <div>
                        <span className="block text-sm font-medium text-[#F5F2EB]">
                          Equipment Delivery &amp; Return Transport
                        </span>
                        <span className="block text-xs text-[#B8B2A6]">
                          Select your estimated distance zone below.
                        </span>
                      </div>
                    </div>
                  </label>

                  {input.includeDelivery && (
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 border-t border-[#F5F2EB]/10 pt-3">
                      {DELIVERY_ZONES.map((zone) => {
                        const selected = input.deliveryZone === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() =>
                              updateField('deliveryZone', zone.id as DeliveryZoneId)
                            }
                            className={`rounded-sm border p-3 text-left transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#D4AF6A] bg-[#D4AF6A]/10'
                                : 'border-[#F5F2EB]/12 bg-[#131318] hover:border-[#F5F2EB]/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-semibold text-[#F5F2EB]">
                                {zone.label}
                              </span>
                              <span className="font-mono-tabular text-xs text-[#D4AF6A]">
                                {zone.illustrativePrice !== null
                                  ? formatCurrency(zone.illustrativePrice)
                                  : 'Manual'}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-[#B8B2A6]">
                              {zone.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Customized decoration */}
                <label className="flex min-h-[52px] items-center justify-between gap-4 rounded-sm border border-[#F5F2EB]/12 bg-[#0E0E12] p-4 cursor-pointer hover:border-[#F5F2EB]/30">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={input.includeCustomizedDecoration}
                      onChange={(e) =>
                        updateField('includeCustomizedDecoration', e.target.checked)
                      }
                      className="h-4 w-4 accent-[#D4AF6A]"
                    />
                    <div>
                      <span className="block text-sm font-medium text-[#F5F2EB]">
                        Customized Decoration &amp; Bespoke Rigging
                      </span>
                      <span className="block text-xs text-[#B8B2A6]">
                        Custom floral-integrated frames, monogram projections, or specialty
                        structures.
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#E7CCA0] shrink-0">
                    Manual Review
                  </span>
                </label>
              </div>
            </div>

            {/* STEP 6: VENUE PHOTOGRAPH */}
            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7">
              <div className="border-b border-[#F5F2EB]/10 pb-4">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                  Step 6
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                  Venue Photograph <span className="text-sm font-normal text-[#B8B2A6]">(Optional)</span>
                </h3>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#B8B2A6]">
                Sharing a photograph helps our lighting designers evaluate ceiling attachment
                points, wall textures, and power access during manual review.{' '}
                <strong className="text-[#E3DDD1]">
                  For human review only:
                </strong>{' '}
                no AI or automated system measures your space or calculates pricing from this
                photograph. Uploaded previews stay in your current browser session and are not
                permanently stored.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                className="sr-only"
                id="est-venue-photo"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
              />

              {input.venuePhoto ? (
                <div className="mt-4 rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={input.venuePhoto.dataUrl}
                      alt="Uploaded venue preview"
                      className="h-28 w-40 rounded-sm object-cover border border-[#F5F2EB]/15"
                    />
                    <div className="flex-1 space-y-2">
                      <p className="text-sm font-medium text-[#F5F2EB]">
                        {input.venuePhoto.name}
                      </p>
                      <p className="font-mono-tabular text-xs text-[#B8B2A6]">
                        {(input.venuePhoto.sizeBytes / (1024 * 1024)).toFixed(2)} MB · Ready
                        for human design review
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#F5F2EB]/20 px-3 py-1.5 text-xs font-medium text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
                        >
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Replace Photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPhotoError(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                            updateField('venuePhoto', null);
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-red-400/30 px-3 py-1.5 text-xs font-medium text-red-300 hover:bg-red-500/10 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex min-h-[108px] w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-[#F5F2EB]/25 bg-[#0E0E12] p-6 text-center transition-colors hover:border-[#D4AF6A]/65 cursor-pointer"
                  >
                    <Upload className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
                    <span className="text-sm font-medium text-[#F5F2EB]">
                      Upload Venue Photograph
                    </span>
                    <span className="text-xs text-[#B8B2A6]">
                      Accepted formats: JPG, JPEG, PNG, WEBP · Maximum file size: 5 MB
                    </span>
                  </button>
                </div>
              )}

              {photoError && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-sm border border-red-400/35 bg-red-500/10 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{photoError}</span>
                </div>
              )}
            </div>
          </div>

          {/* STEP 7: LIVE ESTIMATE SUMMARY SIDEBAR */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <EstimateSummary
              input={input}
              estimate={estimate}
              onEditProject={handleEditProject}
              onRequestQuotation={handleRequestQuotationClick}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
