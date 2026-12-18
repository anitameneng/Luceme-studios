import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/pricingConfig';
import { PageRoute } from '../types/luceme';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F5F2EB]/10 bg-[#0B0B0E]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-semibold tracking-[0.14em] text-[#F5F2EB] whitespace-nowrap shrink-0 transition-colors hover:text-[#D4AF6A]"
        >
          {BUSINESS_CONFIG.businessName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B2A6]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activePage === 'home'
                ? 'text-[#F5F2EB] border-b border-[#D4AF6A]'
                : 'hover:text-[#F5F2EB]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'portfolio')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'services')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F5F2EB] transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              activePage === 'contact'
                ? 'text-[#F5F2EB] border-b border-[#D4AF6A]'
                : 'hover:text-[#F5F2EB]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'estimator')}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D4AF6A] px-4 py-2 text-xs font-semibold tracking-wider text-[#0B0B0E] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#E7CCA0] cursor-pointer"
          >
            Request an Estimate
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F5F2EB]/15 text-[#F5F2EB] md:hidden hover:border-[#D4AF6A]/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#F5F2EB]/10 bg-[#111115] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`min-h-[44px] w-full px-3 text-left text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                activePage === 'home'
                  ? 'bg-[#D4AF6A]/12 text-[#E7CCA0]'
                  : 'text-[#F5F2EB] hover:bg-[#F5F2EB]/5'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'portfolio')}
              className="min-h-[44px] w-full px-3 text-left text-sm font-medium text-[#B8B2A6] rounded-sm hover:bg-[#F5F2EB]/5 hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              Portfolio
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'services')}
              className="min-h-[44px] w-full px-3 text-left text-sm font-medium text-[#B8B2A6] rounded-sm hover:bg-[#F5F2EB]/5 hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`min-h-[44px] w-full px-3 text-left text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-[#D4AF6A]/12 text-[#E7CCA0]'
                  : 'text-[#F5F2EB] hover:bg-[#F5F2EB]/5'
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'estimator')}
              className="mt-2 min-h-[44px] w-full rounded-sm bg-[#D4AF6A] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#0B0B0E] uppercase hover:bg-[#E7CCA0] transition-colors cursor-pointer"
            >
              Request an Estimate
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
