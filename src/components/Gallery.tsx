import { useState } from 'react';
import { ArrowRight, Eye, Sparkles, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/galleryData';

interface GalleryProps {
  onUseInspiration: (item: GalleryItem) => void;
}

function ArchitecturalLightSchematic({ title }: { title: string }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#14141A] p-5"
      aria-label={`Architectural lighting schematic placeholder for ${title}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="warmGlowA" cx="50%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#E7CCA0" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#D4AF6A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#14141A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="uplightLeft" cx="20%" cy="88%" r="35%">
            <stop offset="0%" stopColor="#D4AF6A" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#14141A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="uplightRight" cx="80%" cy="88%" r="35%">
            <stop offset="0%" stopColor="#D4AF6A" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#14141A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="#121217" />
        <rect width="400" height="300" fill="url(#warmGlowA)" />
        <rect width="400" height="300" fill="url(#uplightLeft)" />
        <rect width="400" height="300" fill="url(#uplightRight)" />
        {/* Architectural pavilion lines */}
        <path
          d="M55 245 L55 95 L200 42 L345 95 L345 245"
          stroke="#D4AF6A"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          fill="none"
        />
        <line x1="32" y1="245" x2="368" y2="245" stroke="#F5F2EB" strokeOpacity="0.2" />
        {/* Canopy string arcs */}
        <path
          d="M65 102 Q200 148 335 102"
          stroke="#E7CCA0"
          strokeWidth="1.2"
          strokeDasharray="3 6"
          fill="none"
        />
        <path
          d="M78 126 Q200 168 322 126"
          stroke="#E7CCA0"
          strokeOpacity="0.7"
          strokeWidth="1"
          strokeDasharray="3 7"
          fill="none"
        />
        {/* String light nodes */}
        {[95, 130, 165, 200, 235, 270, 305].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={115 + Math.sin((i / 6) * Math.PI) * 18}
            r="2.5"
            fill="#F5F2EB"
          />
        ))}
        {/* Perimeter uplight cones */}
        <polygon points="80,245 64,175 96,175" fill="#D4AF6A" fillOpacity="0.16" />
        <polygon points="320,245 304,175 336,175" fill="#D4AF6A" fillOpacity="0.16" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#D4AF6A] uppercase">
        <span>Architectural Light Study</span>
        <span className="font-mono">Sample Slot</span>
      </div>
      <div className="relative z-10 text-xs text-[#B8B2A6]">
        Replaceable venue placeholder · Custom pavilion perimeter wash &amp; festoon layout
      </div>
    </div>
  );
}

export function Gallery({ onUseInspiration }: GalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="border-b border-[#F5F2EB]/10 bg-[#0B0B0E] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF6A] uppercase">
              Portfolio Gallery
            </p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Curated Lighting Atmospheres
            </h2>
            <p className="text-sm leading-relaxed text-[#B8B2A6] sm:text-base">
              Explore six signature illumination styles across weddings, private milestones,
              corporate galas, and outdoor spaces. Select any concept to pre-configure your
              quotation estimate.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter gallery by event category"
            className="flex flex-wrap gap-1.5 rounded-sm border border-[#F5F2EB]/10 bg-[#131318] p-1.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF6A] text-[#0B0B0E] font-semibold'
                      : 'text-[#B8B2A6] hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const showFallback = !item.imageSrc || failedImages[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#F5F2EB]/12 bg-[#131318] transition-colors hover:border-[#D4AF6A]/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181F]">
                  {showFallback ? (
                    <ArchitecturalLightSchematic title={item.title} />
                  ) : (
                    <img
                      src={item.imageSrc ?? ''}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveLightboxItem(item)}
                    aria-label={`Inspect ${item.title} design details`}
                    className="absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#F5F2EB]/20 bg-[#0B0B0E]/80 px-2.5 py-1 text-[11px] font-medium text-[#F5F2EB] backdrop-blur-sm transition-colors hover:border-[#D4AF6A] hover:text-[#E7CCA0] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Unboxed metadata with typographic separator */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF6A]">
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-[#F5F2EB]/30">
                        ·
                      </span>
                      <span className="text-[#B8B2A6]">{item.styleTag}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F5F2EB]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#B8B2A6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F5F2EB]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onUseInspiration(item)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#E7CCA0] uppercase whitespace-nowrap transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0E] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Use This Inspiration</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Detail Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-sm border border-[#F5F2EB]/15 bg-[#121217]">
            <div className="relative aspect-[16/10] w-full bg-[#18181F]">
              {activeLightboxItem.imageSrc && !failedImages[activeLightboxItem.id] ? (
                <img
                  src={activeLightboxItem.imageSrc}
                  alt={activeLightboxItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ArchitecturalLightSchematic title={activeLightboxItem.title} />
              )}
              <button
                type="button"
                onClick={() => setActiveLightboxItem(null)}
                aria-label="Close design preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F5F2EB]/25 bg-[#0B0B0E]/85 text-[#F5F2EB] hover:border-[#D4AF6A] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#D4AF6A]">
                {activeLightboxItem.category} · {activeLightboxItem.styleTag}
              </p>
              <h3
                id="lightbox-title"
                className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB]"
              >
                {activeLightboxItem.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8B2A6]">
                {activeLightboxItem.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#F5F2EB]/10 pt-5">
                <p className="text-xs text-[#B8B2A6]">
                  Pre-fills: {activeLightboxItem.inspirationPreset.eventType} ·{' '}
                  {activeLightboxItem.inspirationPreset.venueEnvironment} ·{' '}
                  {activeLightboxItem.inspirationPreset.complexity} Package
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeLightboxItem;
                    setActiveLightboxItem(null);
                    onUseInspiration(selected);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0B0E] uppercase whitespace-nowrap hover:bg-[#E7CCA0] cursor-pointer"
                >
                  <span>Use This Inspiration</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
