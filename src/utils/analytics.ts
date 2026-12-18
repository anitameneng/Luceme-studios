import { LIGHTING_OPTIONS } from '../data/pricingConfig';
import {
  CapstoneMetricSnapshot,
  ConfiguredEstimatePayload,
  InquiryFormData,
  InquiryRecord,
  LightingStyleId,
  SessionAnalyticsCounters,
} from '../types/luceme';

const COUNTERS_STORAGE_KEY = 'luceme_demo_analytics_counters_v1';
const INQUIRIES_STORAGE_KEY = 'luceme_demo_inquiries_v1';

const DEFAULT_COUNTERS: SessionAnalyticsCounters = {
  estimatorStarts: 0,
  completedEstimates: 0,
  submittedInquiries: 0,
  lastUpdatedIso: new Date().toISOString(),
};

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}

export function getSessionCounters(): SessionAnalyticsCounters {
  return safeReadStorage<SessionAnalyticsCounters>(
    COUNTERS_STORAGE_KEY,
    DEFAULT_COUNTERS
  );
}

export function recordEstimatorStart(): SessionAnalyticsCounters {
  const current = getSessionCounters();
  const updated: SessionAnalyticsCounters = {
    ...current,
    estimatorStarts: current.estimatorStarts + 1,
    lastUpdatedIso: new Date().toISOString(),
  };
  safeWriteStorage(COUNTERS_STORAGE_KEY, updated);
  return updated;
}

export function recordEstimateCompleted(): SessionAnalyticsCounters {
  const current = getSessionCounters();
  const updated: SessionAnalyticsCounters = {
    ...current,
    estimatorStarts: Math.max(current.estimatorStarts, 1),
    completedEstimates: current.completedEstimates + 1,
    lastUpdatedIso: new Date().toISOString(),
  };
  safeWriteStorage(COUNTERS_STORAGE_KEY, updated);
  return updated;
}

export function getDemoInquiries(): InquiryRecord[] {
  return safeReadStorage<InquiryRecord[]>(INQUIRIES_STORAGE_KEY, []);
}

export function generateInquiryId(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `INQ-${stamp}-${rand}`;
}

export function buildInquiryRecord(
  form: InquiryFormData,
  configuredEstimate: ConfiguredEstimatePayload | null,
  transmissionMode: 'demo-local' | 'live-endpoint'
): InquiryRecord {
  const isComplete = Boolean(
    form.fullName.trim() &&
      form.email.trim() &&
      form.phone.trim() &&
      form.eventType &&
      form.eventDate &&
      form.venueLocation.trim() &&
      form.projectDescription.trim() &&
      form.privacyConsent
  );

  return {
    inquiryId: generateInquiryId(),
    estimateReferenceNumber: configuredEstimate?.estimate.referenceNumber ?? null,
    submissionDate: new Date().toISOString(),
    customerName: form.fullName.trim(),
    customerEmail: form.email.trim(),
    customerPhone: form.phone.trim(),
    preferredContactMethod: form.preferredContactMethod,
    eventType: form.eventType,
    eventDate: form.eventDate,
    venueLocation: form.venueLocation.trim(),
    venueName: form.venueName.trim(),
    guestCount: form.guestCount.trim(),
    venueAreaSqFt: configuredEstimate ? configuredEstimate.estimate.effectiveAreaSqFt : null,
    venueEnvironment: configuredEstimate ? configuredEstimate.input.venueEnvironment : null,
    lightingOptions: configuredEstimate
      ? Array.from(new Set(configuredEstimate.input.selectedLighting))
      : [],
    complexityLevel: configuredEstimate ? configuredEstimate.input.complexity : null,
    installationSelected: configuredEstimate ? configuredEstimate.input.includeInstallation : false,
    dismantlingSelected: configuredEstimate ? configuredEstimate.input.includeDismantling : false,
    deliveryZone: configuredEstimate
      ? configuredEstimate.input.includeDelivery
        ? configuredEstimate.input.deliveryZone
        : 'None'
      : 'None',
    customizedDecorationSelected: configuredEstimate
      ? configuredEstimate.input.includeCustomizedDecoration
      : false,
    estimatedLow: configuredEstimate ? configuredEstimate.estimate.estimatedLow : null,
    estimatedHigh: configuredEstimate ? configuredEstimate.estimate.estimatedHigh : null,
    estimateMidpoint: configuredEstimate ? configuredEstimate.estimate.indicativeMidpoint : null,
    finalQuote: null, // Intentionally null until reviewed by business
    firstResponseDate: null, // Populated in future CRM workflow
    inquiryStatus: 'New',
    isCompleteRecord: isComplete,
    requiresManualReview: configuredEstimate
      ? configuredEstimate.estimate.requiresManualReview
      : false,
    projectDescription: form.projectDescription.trim(),
    additionalComments: form.additionalComments.trim(),
    hasVenuePhotoAttached: Boolean(form.venuePhoto),
    transmissionMode,
  };
}

export function saveDemoInquiry(record: InquiryRecord): SessionAnalyticsCounters {
  const existing = getDemoInquiries();
  // Persist non-sensitive structured analytics record in demo localStorage
  // (explicitly omit raw base64 venuePhoto image data)
  safeWriteStorage(INQUIRIES_STORAGE_KEY, [record, ...existing].slice(0, 25));

  const counters = getSessionCounters();
  const updated: SessionAnalyticsCounters = {
    ...counters,
    submittedInquiries: counters.submittedInquiries + 1,
    lastUpdatedIso: new Date().toISOString(),
  };
  safeWriteStorage(COUNTERS_STORAGE_KEY, updated);
  return updated;
}

export function computePopularServiceMix(
  inquiries: InquiryRecord[]
): Array<{ id: LightingStyleId; label: string; count: number }> {
  const counts = new Map<LightingStyleId, number>();
  for (const inquiry of inquiries) {
    for (const style of inquiry.lightingOptions) {
      counts.set(style, (counts.get(style) ?? 0) + 1);
    }
  }
  return LIGHTING_OPTIONS.map((opt) => ({
    id: opt.id,
    label: opt.label,
    count: counts.get(opt.id) ?? 0,
  })).sort((a, b) => b.count - a.count);
}

/**
 * Generates the 7 Capstone Business Analytics KPIs, strictly separating
 * live browser-session metrics from metrics requiring future CRM/business records.
 */
export function buildCapstoneMetricSnapshots(
  counters: SessionAnalyticsCounters,
  inquiries: InquiryRecord[]
): CapstoneMetricSnapshot[] {
  const totalInquiries = inquiries.length;
  const completeInquiries = inquiries.filter((i) => i.isCompleteRecord).length;

  const estimateCompletionRate =
    counters.estimatorStarts > 0
      ? `${Math.min(100, Math.round((counters.completedEstimates / counters.estimatorStarts) * 100))}%`
      : 'No session starts yet';

  const inquiryConversionRate =
    counters.completedEstimates > 0
      ? `${Math.min(100, Math.round((counters.submittedInquiries / counters.completedEstimates) * 100))}%`
      : 'Awaiting completed estimate';

  const inquiryCompleteness =
    totalInquiries > 0
      ? `${Math.round((completeInquiries / totalInquiries) * 100)}% (${completeInquiries}/${totalInquiries})`
      : 'No demo inquiries recorded yet';

  const mix = computePopularServiceMix(inquiries).filter((item) => item.count > 0);
  const popularMixValue =
    mix.length > 0
      ? mix
          .slice(0, 2)
          .map((m) => `${m.label} (${m.count})`)
          .join(', ')
      : 'Awaiting inquiry selections';

  // Future-record calculations (evaluated only if records exist with CRM fields)
  const quotedRecords = inquiries.filter(
    (r) => r.finalQuote !== null && r.estimateMidpoint !== null && r.estimateMidpoint > 0
  );
  const varianceValue =
    quotedRecords.length > 0
      ? `${(
          quotedRecords.reduce(
            (acc, r) =>
              acc + (((r.finalQuote as number) - (r.estimateMidpoint as number)) / (r.estimateMidpoint as number)) * 100,
            0
          ) / quotedRecords.length
        ).toFixed(1)}%`
      : 'Requires future finalQuote records';

  const qualified = inquiries.filter((r) => r.inquiryStatus !== 'New');
  const won = inquiries.filter((r) => r.inquiryStatus === 'Won');
  const leadToBookingValue =
    qualified.length > 0
      ? `${Math.round((won.length / qualified.length) * 100)}%`
      : 'Requires future CRM status updates';

  return [
    {
      id: 'estimate-completion-rate',
      name: '1. Estimate Completion Rate',
      formula: '(Completed estimates / Estimator starts) × 100',
      status: 'live-session',
      formattedValue: estimateCompletionRate,
      explanation: `Browser session telemetry: ${counters.completedEstimates} completed / ${counters.estimatorStarts} starts.`,
    },
    {
      id: 'inquiry-conversion-rate',
      name: '2. Inquiry Conversion Rate',
      formula: '(Submitted inquiries / Completed estimates) × 100',
      status: 'live-session',
      formattedValue: inquiryConversionRate,
      explanation: `Browser session telemetry: ${counters.submittedInquiries} submitted / ${counters.completedEstimates} completed.`,
    },
    {
      id: 'inquiry-completeness',
      name: '3. Inquiry Completeness',
      formula: '(Complete inquiries / Total inquiries) × 100',
      status: 'live-session',
      formattedValue: inquiryCompleteness,
      explanation: 'Measured against validated required fields across locally stored demo inquiries.',
    },
    {
      id: 'average-response-time',
      name: '4. Average Response Time',
      formula: 'AVG(firstResponseDate - submissionDate)',
      status: 'requires-business-records',
      formattedValue: 'Requires future business records',
      explanation: 'Cannot be measured in frontend prototype until staff log first-response timestamps in CRM.',
    },
    {
      id: 'estimate-variance',
      name: '5. Estimate Variance',
      formula: '((Final quote - Estimated midpoint) / Estimated midpoint) × 100',
      status: 'requires-business-records',
      formattedValue: varianceValue,
      explanation: 'Compares preliminary estimator midpoint against approved final commercial quotation.',
    },
    {
      id: 'popular-service-mix',
      name: '6. Popular Service Mix',
      formula: 'Frequency distribution of lightingOptions selections',
      status: 'live-session',
      formattedValue: popularMixValue,
      explanation: 'Aggregated from structured demo inquiry records stored in this browser.',
    },
    {
      id: 'lead-to-booking-rate',
      name: '7. Lead-to-Booking Rate',
      formula: '(Confirmed bookings [Won] / Qualified inquiries) × 100',
      status: 'requires-business-records',
      formattedValue: leadToBookingValue,
      explanation: 'Depends on post-consultation status progression (New → Contacted → Quoted → Won/Lost).',
    },
  ];
}
