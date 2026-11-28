import { useState } from 'react';
import { EXHIBITIONS } from '../data/exhibitions';
import { ARTISTS } from '../data/artists';
import { MuseumLink } from '../app/router';
import type { ExhibitionCategory } from '../types/museum';

const CATEGORIES: Array<'All' | ExhibitionCategory> = [
  'All',
  'Luminance & Spatial',
  'Metallurgy & Fluid',
  'Chromatic Optics',
  'Morphogenesis',
];

export function ExhibitionsPage() {
  const [filter, setFilter] = useState<'All' | ExhibitionCategory>('All');

  const filtered =
    filter === 'All'
      ? EXHIBITIONS
      : EXHIBITIONS.filter((e) => e.category === filter);

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <div className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
          Curatorial Program · 2026
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Exhibitions
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
          Six distinct spatial wings compose the architectural spine of KROMA. Browse curatorial dossiers below or step directly into any real-time 3D gallery.
        </p>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter exhibitions by medium"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#F4F1EA] text-[#07080B]'
                    : 'border border-[#F4F1EA]/15 bg-[#0C0E14] text-[#A7ADB8] hover:text-[#F4F1EA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {filtered.map((ex) => {
          const artists = ex.featuredArtistSlugs
            .map((slug) => ARTISTS.find((a) => a.slug === slug)?.name)
            .filter(Boolean)
            .join(', ');

          return (
            <article
              key={ex.slug}
              className="flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0B0D13] overflow-hidden"
            >
              <div>
                {ex.previewImage ? (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#F4F1EA]/10 bg-[#07080B]">
                    <img
                      src={ex.previewImage}
                      alt={ex.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[16/9] w-full items-end border-b border-[#F4F1EA]/10 p-6"
                    style={{
                      background: `radial-gradient(circle at 70% 35%, ${ex.accentHex}28, #07080B 72%)`,
                    }}
                  >
                    <span className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
                      Spatial Chamber {ex.index}
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A7ADB8]">
                    <span className="font-mono tabular-nums">Wing {ex.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ex.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {ex.artworkSlugs.length} {ex.artworkSlugs.length === 1 ? 'Work' : 'Works'}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#F4F1EA]">
                    {ex.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#A7ADB8]">{ex.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                    {ex.shortDescription}
                  </p>
                  <p className="mt-4 text-xs text-[#F4F1EA]/80">
                    Featured Artists: {artists}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#F4F1EA]/10 px-6 py-4">
                <MuseumLink
                  to={`/exhibitions/${ex.slug}`}
                  className="text-xs font-medium text-[#A7ADB8] hover:text-[#F4F1EA]"
                >
                  Read Curatorial Dossier
                </MuseumLink>
                <MuseumLink
                  to={`/museum/${ex.slug}`}
                  className="bg-[#F4F1EA] px-4 py-2 text-xs font-semibold tracking-wider text-[#07080B] uppercase transition-colors hover:bg-[#6E92FF] whitespace-nowrap shrink-0"
                >
                  Enter Exhibition
                </MuseumLink>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
