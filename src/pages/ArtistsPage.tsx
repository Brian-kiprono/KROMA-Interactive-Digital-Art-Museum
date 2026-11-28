import { ARTISTS } from '../data/artists';
import { ARTWORKS } from '../data/artworks';
import { ArtistPortrait } from '../components/ui/ArtistPortrait';
import { MuseumLink } from '../app/router';

export function ArtistsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <div className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#A68BFF] uppercase">
          Commissioned Residents &amp; Fellows
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Artists
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
          Six multidisciplinary sculptors, optical researchers, and shader programmers whose works anchor the inaugural collection of KROMA.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ARTISTS.map((artist) => {
          const artistWorks = ARTWORKS.filter((a) => artist.artworkSlugs.includes(a.slug));
          return (
            <article
              key={artist.slug}
              className="flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0B0D13] overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#F4F1EA]/10">
                  <ArtistPortrait
                    name={artist.name}
                    seed={artist.monogramSeed}
                    accentHex={artist.accentHex}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#A7ADB8]">
                    {artist.nationality} · {artist.birthYear}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-[#F4F1EA]">
                    {artist.name}
                  </h2>
                  <p className="mt-1 text-xs text-[#6E92FF]">{artist.discipline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                    {artist.shortBio}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#F4F1EA]/10 px-6 py-4">
                <p className="text-xs text-[#A7ADB8]">
                  Works: {artistWorks.map((w) => w.title).join(', ')}
                </p>
                <MuseumLink
                  to={`/artists/${artist.slug}`}
                  className="mt-3 inline-block text-xs font-medium text-[#F4F1EA] underline underline-offset-4 hover:text-[#6E92FF]"
                >
                  View Artist Profile →
                </MuseumLink>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
