import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId, SCHOOL_INFO } from '../data/schoolData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'events', label: 'Events' },
  { id: 'alumni', label: 'Alumni' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F1F3D]/10 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer font-serif text-lg font-semibold tracking-tight text-[#0F1F3D] transition-colors hover:text-[#B47B2B] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {SCHOOL_INFO.shortName}
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative cursor-pointer py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#0F1F3D]'
                    : 'text-[#475569] hover:text-[#0F1F3D]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#B47B2B] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`hidden cursor-pointer rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 sm:inline-flex ${
              activePage === 'contact'
                ? 'bg-[#B47B2B] text-white'
                : 'bg-[#0F1F3D] text-white hover:bg-[#182F59]'
            }`}
          >
            Visit &amp; Contact
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#0F1F3D]/15 text-[#0F1F3D] transition-colors hover:bg-[#F1F5F9] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0F1F3D]/10 bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8"
          >
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`min-h-[44px] cursor-pointer border-b border-[#E2E8F0] text-left text-sm font-medium ${
                activePage === 'home' ? 'text-[#B47B2B]' : 'text-[#0F1F3D]'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`min-h-[44px] cursor-pointer border-b border-[#E2E8F0] text-left text-sm font-medium ${
                  activePage === item.id ? 'text-[#B47B2B]' : 'text-[#0F1F3D]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className={`mt-4 min-h-[44px] cursor-pointer rounded-sm px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors ${
                activePage === 'contact' ? 'bg-[#B47B2B]' : 'bg-[#0F1F3D]'
              }`}
            >
              Visit &amp; Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
