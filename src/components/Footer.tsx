import { useState } from 'react';
import { BarChart3, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/pricingConfig';
import { PageRoute } from '../types/luceme';
import {
  buildCapstoneMetricSnapshots,
  getDemoInquiries,
  getSessionCounters,
} from '../utils/analytics';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);

  const counters = showAnalyticsModal ? getSessionCounters() : null;
  const inquiries = showAnalyticsModal ? getDemoInquiries() : [];
  const metrics =
    counters !== null ? buildCapstoneMetricSnapshots(counters, inquiries) : [];

  return (
    <>
      <footer className="border-t border-[#F5F2EB]/10 bg-[#08080A] text-[#B8B2A6]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5F2EB]">
                {BUSINESS_CONFIG.businessName}
              </p>
              <p className="text-sm text-[#D4AF6A]">{BUSINESS_CONFIG.slogan}</p>
              <p className="max-w-md text-sm leading-relaxed text-[#B8B2A6]">
                Creative lighting solutions that transform ordinary venues into memorable
                experiences for weddings, milestone celebrations, corporate galas, and
                private events.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-widest text-[#F5F2EB] uppercase">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'portfolio')}
                    className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    Portfolio Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'services')}
                    className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    Lighting Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'estimator')}
                    className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    Quotation Estimator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-[#D4AF6A] transition-colors cursor-pointer"
                  >
                    Contact &amp; Inquiries
                  </button>
                </li>
              </ul>
            </div>

            {/* Business Contact & Prototype Notice Column */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold tracking-widest text-[#F5F2EB] uppercase">
                Studio Contact
              </h3>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="inline text-[#B8B2A6]/75">Email: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${BUSINESS_CONFIG.contactEmail}`}
                      className="text-[#F5F2EB] hover:text-[#D4AF6A] transition-colors"
                    >
                      {BUSINESS_CONFIG.contactEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline text-[#B8B2A6]/75">Telephone: </dt>
                  <dd className="inline">
                    <a
                      href={`tel:${BUSINESS_CONFIG.telephoneRaw}`}
                      className="text-[#F5F2EB] hover:text-[#D4AF6A] transition-colors"
                    >
                      {BUSINESS_CONFIG.telephone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline text-[#B8B2A6]/75">Service Area: </dt>
                  <dd className="inline text-[#F5F2EB]">{BUSINESS_CONFIG.serviceArea}</dd>
                </div>
                <div>
                  <dt className="inline text-[#B8B2A6]/75">Social: </dt>
                  <dd className="inline">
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
              </dl>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-[#F5F2EB]/10 pt-8 text-xs text-[#B8B2A6]/80 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONFIG.businessName}. Prototype
              demonstration platform — illustrative pricing and browser-local inquiry storage.
            </p>
            <button
              type="button"
              onClick={() => setShowAnalyticsModal(true)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D4AF6A] hover:text-[#E7CCA0] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Capstone Analytics Schema</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Academic Capstone Analytics Specification Modal (read-only schema & session summary) */}
      {showAnalyticsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="analytics-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-md border border-[#F5F2EB]/15 bg-[#121217] p-6 sm:p-8 text-[#F5F2EB]">
            <div className="flex items-start justify-between gap-4 border-b border-[#F5F2EB]/10 pb-4">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
                  MBA Business Analytics Capstone
                </p>
                <h2
                  id="analytics-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]"
                >
                  Inquiry Data Model &amp; Metric Definitions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAnalyticsModal(false)}
                aria-label="Close analytics schema dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F5F2EB]/15 text-[#B8B2A6] hover:border-[#D4AF6A] hover:text-[#F5F2EB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#B8B2A6]">
              This prototype structures estimator configurations and contact submissions into a
              standardized <code className="font-mono text-[#E7CCA0]">InquiryRecord</code>{' '}
              schema. Below is a transparent distinction between metrics calculated from your
              current browser session versus metrics that require future CRM / business
              response records. No fabricated or simulated KPI numbers are shown.
            </p>

            <div className="mt-6 space-y-3">
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-sm border border-[#F5F2EB]/10 bg-[#18181F] p-4"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-sm font-semibold text-[#F5F2EB]">{metric.name}</h3>
                    <span className="font-mono-tabular text-xs font-medium text-[#D4AF6A]">
                      {metric.formattedValue}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#B8B2A6]">
                    Formula: {metric.formula}
                  </p>
                  <p className="mt-1.5 text-xs text-[#B8B2A6]/85">
                    {metric.status === 'live-session'
                      ? 'Source: Live browser-session demo storage'
                      : 'Source: Requires future business CRM records'}{' '}
                    · {metric.explanation}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-sm border border-[#D4AF6A]/25 bg-[#D4AF6A]/5 p-4 text-xs leading-relaxed text-[#B8B2A6]">
              <strong className="text-[#F5F2EB]">Lifecycle Statuses Supported:</strong>{' '}
              New · Contacted · Quoted · Won · Lost. When connected to a backend CRM or
              spreadsheet pipeline, each submitted inquiry carries{' '}
              <code className="font-mono text-[#E7CCA0]">inquiryId</code>,{' '}
              <code className="font-mono text-[#E7CCA0]">estimateMidpoint</code>, and{' '}
              <code className="font-mono text-[#E7CCA0]">finalQuote: null</code> so
              variance and conversion rates can be audited without altering frontend code.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
