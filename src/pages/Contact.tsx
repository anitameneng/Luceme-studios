import { ArrowLeft, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/pricingConfig';
import { ConfiguredEstimatePayload } from '../types/luceme';
import { ContactForm } from '../components/ContactForm';

interface ContactProps {
  configuredEstimate: ConfiguredEstimatePayload | null;
  onBackToHome: (sectionId?: string) => void;
  onClearEstimateAttachment: () => void;
}

export function Contact({
  configuredEstimate,
  onBackToHome,
  onClearEstimateAttachment,
}: ContactProps) {
  return (
    <main className="min-h-screen bg-[#0B0B0E] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <button
          type="button"
          onClick={() => onBackToHome()}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#B8B2A6] uppercase hover:text-[#D4AF6A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        {/* Page Header */}
        <div className="mt-6 max-w-3xl space-y-4">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
            Project Consultation &amp; Quotation Request
          </p>
          <h1
            className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            LET&apos;S CREATE SOMETHING BEAUTIFUL.
          </h1>
          <p className="text-base leading-relaxed text-[#B8B2A6]">
            Tell us about your event and our team will review your requirements to help create
            a lighting experience that matches your vision.
          </p>
        </div>

        {/* 12-Column Split: Studio Contact Info (4 cols) + Customer Inquiry Form (8 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Configurable Studio Details */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#F5F2EB]">
                Studio Contact Details
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B8B2A6]">
                Serving weddings, private celebrations, and corporate events across{' '}
                {BUSINESS_CONFIG.serviceArea}.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3 border-b border-[#F5F2EB]/8 pb-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#B8B2A6]">Business Email</dt>
                    <dd className="mt-0.5 font-medium break-all">
                      <a
                        href={`mailto:${BUSINESS_CONFIG.contactEmail}`}
                        className="text-[#F5F2EB] hover:text-[#D4AF6A] transition-colors"
                      >
                        {BUSINESS_CONFIG.contactEmail}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b border-[#F5F2EB]/8 pb-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#B8B2A6]">Telephone</dt>
                    <dd className="mt-0.5 font-medium">
                      <a
                        href={`tel:${BUSINESS_CONFIG.telephoneRaw}`}
                        className="text-[#F5F2EB] hover:text-[#D4AF6A] transition-colors"
                      >
                        {BUSINESS_CONFIG.telephone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b border-[#F5F2EB]/8 pb-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#B8B2A6]">Service Area</dt>
                    <dd className="mt-0.5 font-medium text-[#F5F2EB]">
                      {BUSINESS_CONFIG.serviceArea}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#B8B2A6]">Social Media</dt>
                    <dd className="mt-0.5 font-medium break-all">
                      <a
                        href={BUSINESS_CONFIG.socialMediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F5F2EB] hover:text-[#D4AF6A] transition-colors"
                      >
                        {BUSINESS_CONFIG.socialMediaLabel}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-6 text-xs leading-relaxed text-[#B8B2A6]">
              <h3 className="text-xs font-semibold tracking-wider text-[#F5F2EB] uppercase">
                How Final Quotes Are Confirmed
              </h3>
              <p className="mt-2">
                Preliminary estimator ranges help align scope and expectations. Final formal
                quotations are issued only after reviewing ceiling rigging points, power
                access, delivery logistics, and event date availability.
              </p>
            </div>
          </aside>

          {/* Right Column: Customer Inquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm
              configuredEstimate={configuredEstimate}
              onEditInEstimator={() => onBackToHome('estimator')}
              onClearEstimateAttachment={onClearEstimateAttachment}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
