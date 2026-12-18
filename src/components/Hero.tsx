import { ArrowDown, Compass } from 'lucide-react';
import { HERO_IMAGE } from '../data/galleryData';
import { BUSINESS_CONFIG } from '../data/pricingConfig';

interface HeroProps {
  onScrollToEstimator: () => void;
  onScrollToPortfolio: () => void;
}

export function Hero({ onScrollToEstimator, onScrollToPortfolio }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-[#F5F2EB]/10 bg-[#0B0B0E]"
    >
      {/* Full-width background photograph */}
      <img
        src={HERO_IMAGE.src}
        alt={HERO_IMAGE.alt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />

      {/* Measured contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0B0E]/92 via-[#0B0B0E]/75 to-[#0B0B0E]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-transparent to-[#0B0B0E]/40"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-medium tracking-[0.22em] text-[#D4AF6A] uppercase">
            {BUSINESS_CONFIG.businessName} · {BUSINESS_CONFIG.slogan}
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-[#F5F2EB]"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
              lineHeight: 1.08,
              textWrap: 'balance',
            }}
          >
            LIGHTING THAT TRANSFORMS EVERY MOMENT.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#E3DDD1] sm:text-lg">
            Discover personalized lighting decoration designed to transform weddings,
            celebrations, corporate events, and special occasions into unforgettable
            experiences.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onScrollToEstimator}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#D4AF6A] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0E] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#E7CCA0] cursor-pointer"
            >
              <span>DESIGN YOUR EVENT</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onScrollToPortfolio}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F5F2EB]/30 bg-[#0B0B0E]/60 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F2EB] uppercase whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors hover:border-[#D4AF6A] hover:text-[#E7CCA0] cursor-pointer"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>EXPLORE OUR DESIGNS</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
