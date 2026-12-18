import {
  ArrowRight,
  Building2,
  Cake,
  Heart,
  PartyPopper,
  Sliders,
  Trees,
} from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  SERVICE_OFFERINGS,
  ServiceOffering,
} from '../data/galleryData';

interface ServicesProps {
  onSelectService: (service: ServiceOffering) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'wedding-lighting':
      return <Heart className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
    case 'birthday-lighting':
      return <Cake className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
    case 'corporate-lighting':
      return <Building2 className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
    case 'private-party':
      return <PartyPopper className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
    case 'outdoor-lighting':
      return <Trees className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
    default:
      return <Sliders className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <>
      {/* Services Section */}
      <section id="services" className="border-b border-[#F5F2EB]/10 bg-[#101014] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
              Tailored Capabilities
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Lighting Decoration Services
            </h2>
            <p className="text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
              Every venue presents distinct ceiling geometry, surface tones, and guest flow.
              Our core offerings adapt to private celebrations, hospitality venues, and
              large-scale corporate gatherings.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_OFFERINGS.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-sm border border-[#F5F2EB]/10 bg-[#15151B] p-7 transition-colors hover:border-[#D4AF6A]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF6A]/25 bg-[#D4AF6A]/10">
                      {getServiceIcon(service.id)}
                    </div>
                    <span className="font-mono-tabular text-xs text-[#B8B2A6]/70">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F2EB]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2A6]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F5F2EB]/8">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[38px] items-center gap-2 text-xs font-semibold tracking-wider text-[#D4AF6A] uppercase transition-colors hover:text-[#E7CCA0] cursor-pointer"
                  >
                    <span>Configure in Estimator</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="border-b border-[#F5F2EB]/10 bg-[#0B0B0E] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
                How It Works
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
                From Inspiration to Preliminary Estimate in Four Steps
              </h2>
            </div>
            <p className="text-sm text-[#B8B2A6] max-w-md">
              Transparent rule-based pricing assumptions guide your budget conversation before
              any site visit.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#D4AF6A]/40 pt-5"
              >
                <span className="font-mono-tabular text-xs font-medium text-[#D4AF6A]">
                  {item.step}.
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F2EB]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B2A6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
