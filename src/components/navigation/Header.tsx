import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { BRAND_CONFIG } from '../../config/brand';
import { MuseumLink, useRouter } from '../../app/router';

interface HeaderProps {
  immersive?: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Exhibitions', to: '/exhibitions' },
  { label: 'Artists', to: '/artists' },
  { label: 'Journal', to: '/journal' },
  { label: 'About', to: '/about' },
];

export function Header({ immersive = false }: HeaderProps) {
  const { route } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`${
        immersive ? 'fixed top-0 left-0 right-0 z-30 bg-[#07080B]/88' : 'sticky top-0 z-30 bg-[#07080B]/95'
      } border-b border-[#F4F1EA]/10`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-3.5 md:px-8">
        {/* Zone 1: Single-line Brand Wordmark + SVG Monogram */}
        <MuseumLink
          to="/"
          ariaLabel="KROMA Home"
          className="flex items-center gap-2.5 text-[#F4F1EA] whitespace-nowrap shrink-0"
        >
          <BrandMark size={26} variant="dark" />
          <span className="font-serif text-xl font-medium tracking-[0.2em]">
            {BRAND_CONFIG.name}
          </span>
        </MuseumLink>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active =
              item.to === '/'
                ? route.path === '/'
                : route.path.startsWith(item.to);
            return (
              <MuseumLink
                key={item.to}
                to={item.to}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#F4F1EA] underline decoration-[#6E92FF] decoration-2 underline-offset-8'
                    : 'text-[#A7ADB8] hover:text-[#F4F1EA]'
                }`}
              >
                {item.label}
              </MuseumLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <MuseumLink
            to={immersive ? '/' : '/museum'}
            className="border border-[#F4F1EA]/25 bg-[#F4F1EA] px-4 py-2 text-xs font-semibold tracking-wider text-[#07080B] uppercase transition-colors hover:bg-[#6E92FF] hover:border-[#6E92FF] hover:text-[#07080B] whitespace-nowrap shrink-0"
          >
            {immersive ? 'Exit Museum' : 'Enter Museum'}
          </MuseumLink>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/15 text-[#F4F1EA] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F4F1EA]/10 bg-[#0A0C12] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <MuseumLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#F4F1EA] hover:text-[#6E92FF]"
              >
                {item.label}
              </MuseumLink>
            ))}
            <div className="mt-2 border-t border-[#F4F1EA]/10 pt-3 flex gap-6">
              <MuseumLink
                to="/visit"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#A7ADB8] hover:text-[#F4F1EA]"
              >
                Visit Info
              </MuseumLink>
              <MuseumLink
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#A7ADB8] hover:text-[#F4F1EA]"
              >
                Contact
              </MuseumLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
