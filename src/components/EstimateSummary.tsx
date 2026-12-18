import { AlertCircle, ArrowRight, Edit3, FileText } from 'lucide-react';
import {
  DELIVERY_ZONES,
  LIGHTING_OPTIONS,
  PRICING_RATES,
} from '../data/pricingConfig';
import { EstimateResult, EstimatorInput } from '../types/luceme';
import { formatCurrency } from '../utils/calculateEstimate';

interface EstimateSummaryProps {
  input: EstimatorInput;
  estimate: EstimateResult;
  onEditProject: () => void;
  onRequestQuotation: () => void;
}

export function EstimateSummary({
  input,
  estimate,
  onEditProject,
  onRequestQuotation,
}: EstimateSummaryProps) {
  const selectedLightingLabels = input.selectedLighting
    .map((id) => LIGHTING_OPTIONS.find((opt) => opt.id === id)?.label)
    .filter((label): label is string => Boolean(label));

  const selectedServices: string[] = [];
  if (input.includeInstallation) {
    selectedServices.push(`Installation (${input.complexity})`);
  }
  if (input.includeDismantling) {
    selectedServices.push('Dismantling');
  }
  if (input.includeDelivery) {
    const zoneLabel =
      DELIVERY_ZONES.find((z) => z.id === input.deliveryZone)?.label ?? 'Local Zone';
    selectedServices.push(`Delivery (${zoneLabel})`);
  }
  if (input.includeCustomizedDecoration) {
    selectedServices.push('Customized Decoration');
  }

  return (
    <aside
      aria-label="Live preliminary quotation summary"
      className="rounded-sm border border-[#D4AF6A]/35 bg-[#131318] p-6 sm:p-7"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F5F2EB]/10 pb-4">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
            Step 7 · Live Estimate
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
            Preliminary Summary
          </h3>
        </div>
        <div className="text-right">
          <span className="block text-[11px] text-[#B8B2A6]">Estimate Reference</span>
          <span className="font-mono-tabular text-xs font-medium text-[#E7CCA0]">
            {estimate.referenceNumber}
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#B8B2A6]">
        {PRICING_RATES.ratesLabel} · Figures update automatically as you configure.
      </p>

      {/* Project Snapshot */}
      <dl className="mt-5 space-y-2.5 border-b border-[#F5F2EB]/10 pb-5 text-xs">
        <div className="flex justify-between gap-4">
          <dt className="text-[#B8B2A6]">Selected Event</dt>
          <dd className="text-right font-medium text-[#F5F2EB]">
            {input.eventType}
            {input.eventDate ? ` · ${input.eventDate}` : ''}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#B8B2A6]">Venue Size</dt>
          <dd className="text-right font-medium text-[#F5F2EB]">
            {estimate.isValidArea
              ? `${estimate.effectiveAreaSqFt.toLocaleString()} sq. ft. (${input.venueEnvironment})`
              : 'Enter valid sq. ft.'}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#B8B2A6]">Decoration Package</dt>
          <dd className="text-right font-medium text-[#F5F2EB]">{input.complexity}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#B8B2A6]">Lighting Options</dt>
          <dd className="text-right font-medium text-[#F5F2EB]">
            {selectedLightingLabels.length > 0
              ? selectedLightingLabels.join(', ')
              : 'None selected'}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#B8B2A6]">Additional Services</dt>
          <dd className="text-right font-medium text-[#F5F2EB]">
            {selectedServices.length > 0 ? selectedServices.join(', ') : 'None selected'}
          </dd>
        </div>
      </dl>

      {/* Validation Warning if invalid area */}
      {!estimate.isValidArea && estimate.areaError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-sm border border-amber-400/35 bg-amber-400/10 p-3 text-xs text-amber-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>{estimate.areaError}</span>
        </div>
      )}

      {/* Itemized Breakdown */}
      <div className="mt-5">
        <h4 className="text-xs font-semibold tracking-wider text-[#B8B2A6] uppercase">
          Itemized Cost Breakdown
        </h4>
        <ul className="mt-3 space-y-2.5 text-sm">
          {estimate.lineItems.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 border-b border-[#F5F2EB]/6 pb-2"
            >
              <div>
                <p className="text-sm text-[#F5F2EB]">{item.label}</p>
                <p className="text-xs text-[#B8B2A6]/80">{item.detail}</p>
              </div>
              <span
                className={`font-mono-tabular text-sm whitespace-nowrap shrink-0 ${
                  item.manualReview ? 'text-[#E7CCA0]' : 'font-medium text-[#F5F2EB]'
                }`}
              >
                {item.amount !== null ? formatCurrency(item.amount) : 'Manual Review'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Totals & Indicative Range */}
      <div className="mt-5 space-y-2 rounded-sm border border-[#F5F2EB]/10 bg-[#0E0E12] p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B8B2A6]">Subtotal</span>
          <span className="font-mono-tabular font-medium text-[#F5F2EB]">
            {formatCurrency(estimate.subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#B8B2A6]">Contingency (10%)</span>
          <span className="font-mono-tabular font-medium text-[#F5F2EB]">
            {formatCurrency(estimate.contingency)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-[#F5F2EB]/10 pt-2.5 text-sm">
          <span className="font-medium text-[#E7CCA0]">Indicative Midpoint</span>
          <span className="font-mono-tabular text-base font-semibold text-[#E7CCA0]">
            {formatCurrency(estimate.indicativeMidpoint)}
          </span>
        </div>
        <div className="mt-2 border-t border-[#F5F2EB]/10 pt-3">
          <p className="text-xs text-[#B8B2A6]">Estimated Preliminary Range (±10%)</p>
          <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#F5F2EB]">
            {formatCurrency(estimate.estimatedLow)} – {formatCurrency(estimate.estimatedHigh)}
          </p>
        </div>
      </div>

      {/* Manual review notice if bespoke options selected */}
      {estimate.requiresManualReview && (
        <div className="mt-4 rounded-sm border border-[#D4AF6A]/30 bg-[#D4AF6A]/8 p-3 text-xs leading-relaxed text-[#E7CCA0]">
          <p className="font-semibold flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Additional Manual Scoping Included</span>
          </p>
          <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#E3DDD1]/90">
            {estimate.manualReviewReasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Mandatory Disclaimer */}
      <p className="mt-5 text-[11px] leading-relaxed text-[#B8B2A6]/85">
        {estimate.disclaimer}
      </p>

      {/* Primary Action Buttons */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onRequestQuotation}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0E] uppercase transition-colors hover:bg-[#E7CCA0] cursor-pointer"
        >
          <span>REQUEST FINAL QUOTATION</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onEditProject}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#F5F2EB]/20 bg-transparent px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F5F2EB] uppercase transition-colors hover:border-[#D4AF6A] hover:text-[#E7CCA0] cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>EDIT MY PROJECT</span>
        </button>
      </div>
    </aside>
  );
}
