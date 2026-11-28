import { BrandMark } from '../ui/BrandMark';
import { BRAND_CONFIG } from '../../config/brand';
import { MuseumLink } from '../../app/router';

export function Footer() {
  return (
    <footer className="border-t border-[#F4F1EA]/10 bg-[#07080B] text-[#A7ADB8]">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <MuseumLink to="/" className="inline-flex items-center gap-2.5 text-[#F4F1EA]">
              <BrandMark size={28} variant="dark" />
              <span className="font-serif text-xl tracking-[0.2em]">{BRAND_CONFIG.name}</span>
            </MuseumLink>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A7ADB8]">
              {BRAND_CONFIG.fullName}. An architectural digital institution dedicated to real-time sculpture, spatial optics, and procedural art.
            </p>
            <p className="mt-4 text-xs text-[#A7ADB8]/80">{BRAND_CONFIG.locationLabel}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-[#F4F1EA] uppercase">
              Galleries
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <MuseumLink to="/museum" className="hover:text-[#F4F1EA] transition-colors">
                  Enter 3D Museum
                </MuseumLink>
              </li>
              <li>
                <MuseumLink to="/exhibitions" className="hover:text-[#F4F1EA] transition-colors">
                  Exhibition Directory
                </MuseumLink>
              </li>
              <li>
                <MuseumLink to="/artists" className="hover:text-[#F4F1EA] transition-colors">
                  Artists & Fellows
                </MuseumLink>
              </li>
              <li>
                <MuseumLink to="/journal" className="hover:text-[#F4F1EA] transition-colors">
                  Curatorial Journal
                </MuseumLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-[#F4F1EA] uppercase">
              Institution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <MuseumLink to="/about" className="hover:text-[#F4F1EA] transition-colors">
                  About KROMA
                </MuseumLink>
              </li>
              <li>
                <MuseumLink to="/visit" className="hover:text-[#F4F1EA] transition-colors">
                  Visit & Accessibility
                </MuseumLink>
              </li>
              <li>
                <MuseumLink to="/contact" className="hover:text-[#F4F1EA] transition-colors">
                  Contact & Press
                </MuseumLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F4F1EA]/10 pt-6 text-xs text-[#A7ADB8]/80 sm:flex-row sm:items-center">
          <p>© {BRAND_CONFIG.foundedYear} {BRAND_CONFIG.fullName}. All artworks & architecture original.</p>
          <p>{BRAND_CONFIG.curatorialEmail}</p>
        </div>
      </div>
    </footer>
  );
}
