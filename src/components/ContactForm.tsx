import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  Image as ImageIcon,
  Send,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  DELIVERY_ZONES,
  EVENT_TYPES,
  LIGHTING_OPTIONS,
} from '../data/pricingConfig';
import {
  ConfiguredEstimatePayload,
  EventType,
  InquiryFormData,
  InquiryRecord,
  PreferredContactMethod,
} from '../types/luceme';
import { buildInquiryRecord, saveDemoInquiry } from '../utils/analytics';
import { formatCurrency } from '../utils/calculateEstimate';
import {
  InquiryFieldErrors,
  readFileAsVenuePhoto,
  validateInquiryForm,
  validateVenuePhotoFile,
} from '../utils/validation';

interface ContactFormProps {
  configuredEstimate: ConfiguredEstimatePayload | null;
  onEditInEstimator: () => void;
  onClearEstimateAttachment: () => void;
}

function buildInitialFormState(
  configured: ConfiguredEstimatePayload | null
): InquiryFormData {
  if (!configured) {
    return {
      fullName: '',
      email: '',
      phone: '',
      preferredContactMethod: 'Email',
      eventType: 'Wedding',
      eventDate: '',
      venueLocation: '',
      venueName: '',
      guestCount: '',
      projectDescription: '',
      additionalComments: '',
      privacyConsent: false,
      venuePhoto: null,
    };
  }

  const lightingLabels = configured.input.selectedLighting
    .map((id) => LIGHTING_OPTIONS.find((opt) => opt.id === id)?.label)
    .filter((l): l is string => Boolean(l));

  const autoDescription = `Requesting lighting consultation for a ${configured.input.eventType.toLowerCase()} (${configured.input.venueEnvironment.toLowerCase()}, approx. ${configured.estimate.effectiveAreaSqFt.toLocaleString()} sq. ft.) with the ${configured.input.complexity} package${
    lightingLabels.length > 0 ? ` featuring ${lightingLabels.join(', ')}` : ''
  }.`;

  return {
    fullName: '',
    email: '',
    phone: '',
    preferredContactMethod: 'Email',
    eventType: configured.input.eventType,
    eventDate: configured.input.eventDate,
    venueLocation: configured.input.venueCity,
    venueName: configured.input.venueName,
    guestCount: configured.input.guestCount,
    projectDescription: autoDescription,
    additionalComments: '',
    privacyConsent: false,
    venuePhoto: configured.input.venuePhoto,
  };
}

export function ContactForm({
  configuredEstimate,
  onEditInEstimator,
  onClearEstimateAttachment,
}: ContactFormProps) {
  const [form, setForm] = useState<InquiryFormData>(() =>
    buildInitialFormState(configuredEstimate)
  );
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync form fields whenever a newly configured estimate arrives
  useEffect(() => {
    if (configuredEstimate) {
      setForm((prev) => {
        const next = buildInitialFormState(configuredEstimate);
        return {
          ...next,
          fullName: prev.fullName,
          email: prev.email,
          phone: prev.phone,
          preferredContactMethod: prev.preferredContactMethod,
          additionalComments: prev.additionalComments,
        };
      });
      setSubmittedRecord(null);
    }
  }, [configuredEstimate]);

  const updateField = <K extends keyof InquiryFormData>(
    field: K,
    value: InquiryFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handlePhotoSelect = async (file: File | undefined) => {
    if (!file) return;
    setPhotoError(null);
    const check = validateVenuePhotoFile(file);
    if (!check.valid) {
      setPhotoError(check.error ?? 'Invalid image file.');
      return;
    }
    try {
      const photo = await readFileAsVenuePhoto(file);
      updateField('venuePhoto', photo);
    } catch {
      setPhotoError('Unable to process the selected image.');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionError(null);

    const validationErrors = validateInquiryForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = BUSINESS_CONFIG.inquiryApiEndpoint.trim();
      if (endpoint) {
        const record = buildInquiryRecord(form, configuredEstimate, 'live-endpoint');
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });
        if (!response.ok) {
          throw new Error(`Server returned status ${response.status}`);
        }
        saveDemoInquiry(record);
        setSubmittedRecord(record);
      } else {
        // Explicit Prototype Demo Mode: do NOT pretend external email delivery happened
        const demoRecord = buildInquiryRecord(form, configuredEstimate, 'demo-local');
        saveDemoInquiry(demoRecord);
        setSubmittedRecord(demoRecord);
      }
    } catch {
      setSubmissionError(
        'We could not deliver your inquiry to the configured submission service. Please try again or contact LUCEME STUDIOS directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRecord = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(submittedRecord, null, 2));
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadJson = () => {
    if (!submittedRecord) return;
    const blob = new Blob([JSON.stringify(submittedRecord, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${submittedRecord.inquiryId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (submittedRecord) {
    const isLive = submittedRecord.transmissionMode === 'live-endpoint';
    return (
      <div
        role="status"
        className="rounded-sm border border-[#D4AF6A]/45 bg-[#131318] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4AF6A] uppercase">
              {isLive
                ? 'Inquiry Delivered'
                : 'Prototype Demo Mode · Local Record Created'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
              {isLive
                ? 'Your Project Inquiry Has Been Received'
                : 'Structured Inquiry Prepared for Demonstration'}
            </h2>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 rounded-sm border border-[#F5F2EB]/10 bg-[#0E0E12] p-4 sm:grid-cols-2">
          <div>
            <span className="block text-[11px] text-[#B8B2A6]">Inquiry Reference Number</span>
            <span className="font-mono-tabular text-base font-semibold text-[#E7CCA0]">
              {submittedRecord.inquiryId}
            </span>
          </div>
          {submittedRecord.estimateReferenceNumber && (
            <div>
              <span className="block text-[11px] text-[#B8B2A6]">
                Linked Estimate Reference
              </span>
              <span className="font-mono-tabular text-base font-semibold text-[#F5F2EB]">
                {submittedRecord.estimateReferenceNumber}
              </span>
            </div>
          )}
        </div>

        {!isLive ? (
          <div className="mt-4 rounded-sm border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100">
            <strong>Important Prototype Notice:</strong> No live email server or backend CRM
            endpoint is currently configured in <code className="font-mono">pricingConfig.ts</code>,
            so this inquiry has <strong>not</strong> been transmitted externally. The complete
            structured record has been saved locally in this browser session for academic and
            business analytics demonstration.
          </div>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-[#B8B2A6]">
            Our lighting team will review your project specifications and follow up via your
            preferred contact method ({submittedRecord.preferredContactMethod}).
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopyRecord}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#F5F2EB]/20 px-4 py-2 text-xs font-medium text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copiedBrief ? 'Copied JSON Record' : 'Copy Structured Inquiry JSON'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#F5F2EB]/20 px-4 py-2 text-xs font-medium text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download JSON Record</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubmittedRecord(null);
              setForm(buildInitialFormState(configuredEstimate));
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#D4AF6A] px-4 py-2 text-xs font-semibold text-[#0B0B0E] uppercase tracking-wider hover:bg-[#E7CCA0] cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Attached Estimator Brief if user navigated from Estimator */}
      {configuredEstimate && (
        <div className="rounded-sm border border-[#D4AF6A]/45 bg-[#15151C] p-5 sm:p-6">
          <div className="flex flex-col gap-3 border-b border-[#F5F2EB]/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF6A] uppercase">
                Attached Estimate Configuration
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-[#F5F2EB]">
                Reference {configuredEstimate.estimate.referenceNumber}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onEditInEstimator}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#F5F2EB]/20 px-3 py-1.5 text-xs font-medium text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Estimate</span>
              </button>
              <button
                type="button"
                onClick={onClearEstimateAttachment}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#F5F2EB]/15 px-3 py-1.5 text-xs text-[#B8B2A6] hover:text-red-300 cursor-pointer"
              >
                <span>Detach</span>
              </button>
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-[#B8B2A6]">Package &amp; Venue</dt>
              <dd className="mt-0.5 font-medium text-[#F5F2EB]">
                {configuredEstimate.input.complexity} ·{' '}
                {configuredEstimate.estimate.effectiveAreaSqFt.toLocaleString()} sq. ft. (
                {configuredEstimate.input.venueEnvironment})
              </dd>
            </div>
            <div>
              <dt className="text-[#B8B2A6]">Lighting Preferences</dt>
              <dd className="mt-0.5 font-medium text-[#F5F2EB]">
                {configuredEstimate.input.selectedLighting.length > 0
                  ? configuredEstimate.input.selectedLighting
                      .map((id) => LIGHTING_OPTIONS.find((o) => o.id === id)?.label ?? id)
                      .join(', ')
                  : 'None selected'}
              </dd>
            </div>
            <div>
              <dt className="text-[#B8B2A6]">Indicative Range (Illustrative)</dt>
              <dd className="mt-0.5 font-mono-tabular font-semibold text-[#E7CCA0]">
                {formatCurrency(configuredEstimate.estimate.estimatedLow)} –{' '}
                {formatCurrency(configuredEstimate.estimate.estimatedHigh)} (Midpoint{' '}
                {formatCurrency(configuredEstimate.estimate.indicativeMidpoint)})
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-[#B8B2A6]">Additional Services</dt>
              <dd className="mt-0.5 font-medium text-[#F5F2EB]">
                {[
                  configuredEstimate.input.includeInstallation
                    ? `Installation (${configuredEstimate.input.complexity})`
                    : null,
                  configuredEstimate.input.includeDismantling ? 'Dismantling' : null,
                  configuredEstimate.input.includeDelivery
                    ? `Delivery (${
                        DELIVERY_ZONES.find(
                          (z) => z.id === configuredEstimate.input.deliveryZone
                        )?.label ?? 'Local'
                      })`
                    : null,
                  configuredEstimate.input.includeCustomizedDecoration
                    ? 'Customized Decoration'
                    : null,
                ]
                  .filter(Boolean)
                  .join(' · ') || 'None selected'}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* Inquiry Form */}
      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-8"
      >
        <div className="border-b border-[#F5F2EB]/10 pb-4">
          <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
            Customer Inquiry Form
          </h2>
          <p className="mt-1 text-xs text-[#B8B2A6]">
            Fields marked with <span className="text-[#D4AF6A]">*</span> are required for our
            team to review your inquiry.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label htmlFor="inq-name" className="block text-xs font-medium text-[#E3DDD1]">
              Full Name <span className="text-[#D4AF6A]">*</span>
            </label>
            <input
              id="inq-name"
              type="text"
              autoComplete="name"
              value={form.fullName}
              aria-invalid={Boolean(errors.fullName)}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="inq-email" className="block text-xs font-medium text-[#E3DDD1]">
              Email Address <span className="text-[#D4AF6A]">*</span>
            </label>
            <input
              id="inq-email"
              type="email"
              autoComplete="email"
              value={form.email}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="inq-phone" className="block text-xs font-medium text-[#E3DDD1]">
              Telephone Number <span className="text-[#D4AF6A]">*</span>
            </label>
            <input
              id="inq-phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              aria-invalid={Boolean(errors.phone)}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="(555) 234-5678"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Preferred Contact Method */}
          <div>
            <label
              htmlFor="inq-contact-method"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Preferred Contact Method <span className="text-[#D4AF6A]">*</span>
            </label>
            <select
              id="inq-contact-method"
              value={form.preferredContactMethod}
              onChange={(e) =>
                updateField(
                  'preferredContactMethod',
                  e.target.value as PreferredContactMethod
                )
              }
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB]"
            >
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="Text / SMS">Text / SMS</option>
            </select>
          </div>

          {/* Event Type */}
          <div>
            <label
              htmlFor="inq-event-type"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Event Type <span className="text-[#D4AF6A]">*</span>
            </label>
            <select
              id="inq-event-type"
              value={form.eventType}
              aria-invalid={Boolean(errors.eventType)}
              onChange={(e) => updateField('eventType', e.target.value as EventType)}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB]"
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.eventType}
              </p>
            )}
          </div>

          {/* Event Date */}
          <div>
            <label
              htmlFor="inq-event-date"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Event Date <span className="text-[#D4AF6A]">*</span>
            </label>
            <input
              id="inq-event-date"
              type="date"
              value={form.eventDate}
              aria-invalid={Boolean(errors.eventDate)}
              onChange={(e) => updateField('eventDate', e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB]"
            />
            {errors.eventDate && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.eventDate}
              </p>
            )}
          </div>

          {/* Venue Location */}
          <div>
            <label
              htmlFor="inq-venue-location"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Venue Location / City <span className="text-[#D4AF6A]">*</span>
            </label>
            <input
              id="inq-venue-location"
              type="text"
              value={form.venueLocation}
              aria-invalid={Boolean(errors.venueLocation)}
              onChange={(e) => updateField('venueLocation', e.target.value)}
              placeholder="City, neighborhood, or venue address"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.venueLocation && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.venueLocation}
              </p>
            )}
          </div>

          {/* Optional Venue Name */}
          <div>
            <label
              htmlFor="inq-venue-name"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Venue Name <span className="text-[#B8B2A6]/70">(optional)</span>
            </label>
            <input
              id="inq-venue-name"
              type="text"
              value={form.venueName}
              onChange={(e) => updateField('venueName', e.target.value)}
              placeholder="Hotel, hall, garden, or private residence"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
          </div>

          {/* Optional Guest Count */}
          <div>
            <label
              htmlFor="inq-guests"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Estimated Number of Guests{' '}
              <span className="text-[#B8B2A6]/70">(optional)</span>
            </label>
            <input
              id="inq-guests"
              type="number"
              min={1}
              value={form.guestCount}
              aria-invalid={Boolean(errors.guestCount)}
              onChange={(e) => updateField('guestCount', e.target.value)}
              placeholder="e.g., 150"
              className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.guestCount && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.guestCount}
              </p>
            )}
          </div>

          {/* Project Description */}
          <div className="sm:col-span-2">
            <label
              htmlFor="inq-description"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Project Description <span className="text-[#D4AF6A]">*</span>
            </label>
            <textarea
              id="inq-description"
              rows={4}
              value={form.projectDescription}
              aria-invalid={Boolean(errors.projectDescription)}
              onChange={(e) => updateField('projectDescription', e.target.value)}
              placeholder="Share your venue layout, preferred atmosphere, focal areas (entrance, dining, stage), and event schedule."
              className="mt-1.5 w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
            {errors.projectDescription && (
              <p className="mt-1 text-xs text-red-300" role="alert">
                {errors.projectDescription}
              </p>
            )}
          </div>

          {/* Optional Additional Comments */}
          <div className="sm:col-span-2">
            <label
              htmlFor="inq-comments"
              className="block text-xs font-medium text-[#E3DDD1]"
            >
              Additional Comments{' '}
              <span className="text-[#B8B2A6]/70">(optional)</span>
            </label>
            <textarea
              id="inq-comments"
              rows={2}
              value={form.additionalComments}
              onChange={(e) => updateField('additionalComments', e.target.value)}
              placeholder="Load-in restrictions, planner contact, or preferred consultation times."
              className="mt-1.5 w-full rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] px-3 py-2 text-sm text-[#F5F2EB] placeholder:text-[#B8B2A6]/50"
            />
          </div>

          {/* Optional Venue Photograph */}
          <div className="sm:col-span-2">
            <span className="block text-xs font-medium text-[#E3DDD1]">
              Venue Photograph <span className="text-[#B8B2A6]/70">(optional · human review only)</span>
            </span>

            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              className="sr-only"
              id="inq-venue-photo"
              onChange={(e) => handlePhotoSelect(e.target.files?.[0])}
            />

            {form.venuePhoto ? (
              <div className="mt-2 flex flex-col gap-3 rounded-sm border border-[#F5F2EB]/15 bg-[#0E0E12] p-3.5 sm:flex-row sm:items-center">
                <img
                  src={form.venuePhoto.dataUrl}
                  alt="Attached venue photograph preview"
                  className="h-20 w-28 rounded-sm object-cover border border-[#F5F2EB]/15"
                />
                <div className="flex-1 text-xs">
                  <p className="font-medium text-[#F5F2EB]">{form.venuePhoto.name}</p>
                  <p className="mt-0.5 text-[#B8B2A6]">
                    {(form.venuePhoto.sizeBytes / (1024 * 1024)).toFixed(2)} MB · Held in
                    browser session only
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#F5F2EB]/20 px-2.5 py-1 text-xs text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
                    >
                      <ImageIcon className="h-3 w-3" aria-hidden="true" />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (fileInputRef.current) fileInputRef.current.value = '';
                        updateField('venuePhoto', null);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-red-400/30 px-2.5 py-1 text-xs text-red-300 hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-2 flex min-h-[76px] w-full items-center justify-center gap-2 rounded-sm border border-dashed border-[#F5F2EB]/20 bg-[#0E0E12] px-4 py-3 text-xs text-[#B8B2A6] hover:border-[#D4AF6A]/60 hover:text-[#F5F2EB] cursor-pointer"
              >
                <Upload className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                <span>Attach JPG, JPEG, PNG, or WEBP venue photo (max 5 MB)</span>
              </button>
            )}

            {photoError && (
              <p className="mt-1.5 text-xs text-red-300" role="alert">
                {photoError}
              </p>
            )}
          </div>

          {/* Privacy Consent Checkbox */}
          <div className="sm:col-span-2 rounded-sm border border-[#F5F2EB]/10 bg-[#0E0E12] p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.privacyConsent}
                aria-invalid={Boolean(errors.privacyConsent)}
                onChange={(e) => updateField('privacyConsent', e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#D4AF6A]"
              />
              <span className="text-xs leading-relaxed text-[#B8B2A6]">
                <strong className="text-[#F5F2EB]">
                  Privacy &amp; Prototype Storage Notice <span className="text-[#D4AF6A]">*</span>:
                </strong>{' '}
                I consent to LUCEME STUDIOS structuring my project details for quotation review.
                I understand that in this prototype demonstration, non-sensitive inquiry fields are
                stored only in local browser storage and uploaded photographs are not permanently
                archived without a configured secure backend.
              </span>
            </label>
            {errors.privacyConsent && (
              <p className="mt-2 text-xs text-red-300" role="alert">
                {errors.privacyConsent}
              </p>
            )}
          </div>
        </div>

        {submissionError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-sm border border-red-400/35 bg-red-500/10 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submissionError}</span>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#B8B2A6]">
            {BUSINESS_CONFIG.inquiryApiEndpoint.trim()
              ? 'Submissions are sent to the configured studio endpoint.'
              : 'Prototype Demo Mode: generates a structured inquiry reference locally.'}
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0E] uppercase transition-colors hover:bg-[#E7CCA0] disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSubmitting ? 'Processing...' : 'Submit Project Inquiry'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
