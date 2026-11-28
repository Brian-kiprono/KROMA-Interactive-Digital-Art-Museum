import { ArrowLeft } from 'lucide-react';
import { getArtistBySlug } from '../data/artists';
import { ARTWORKS } from '../data/artworks';
import { EXHIBITIONS } from '../data/exhibitions';
import { ArtistPortrait } from '../components/ui/ArtistPortrait';
import { MuseumLink } from '../app/router';

interface ArtistDetailPageProps {
  slug: string;
}

export function ArtistDetailPage({ slug }: ArtistDetailPageProps) {
  const artist = getArtistBySlug(slug);

  if (!artist) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-serif text-4xl text-[#F4F1EA]">Artist Not Found</h1>
        <MuseumLink
          to="/artists"
          className="mt-8 inline-block border border-[#F4F1EA]/25 px-5 py-2.5 text-xs uppercase tracking-wider text-[#F4F1EA]"
        >
          Return to Artists
        </MuseumLink>
      </main>
    );
  }

  const works = ARTWORKS.filter((a) => artist.artworkSlugs.includes(a.slug));
  const exhibitions = EXHIBITIONS.filter((e) => artist.exhibitionSlugs.includes(e.slug));

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <MuseumLink
        to="/artists"
        className="inline-flex items-center gap-2 text-xs text-[#A7ADB8] hover:text-[#F4F1EA]"
      >
        <ArrowLeft size={14} />
        <span>All Artists</span>
      </MuseumLink>

      <section className="mt-8 grid grid-cols-1 gap-10 border-b border-[#F4F1EA]/10 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-4 aspect-square overflow-hidden border border-[#F4F1EA]/10">
          <ArtistPortrait
            name={artist.name}
            seed={artist.monogramSeed}
            accentHex={artist.accentHex}
          />
        </div>

        <div className="lg:col-span-8 flex flex-col justify-center">
          <p className="text-xs text-[#A7ADB8]">
            {artist.nationality} · {artist.birthYear}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
            {artist.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-[#6E92FF]">{artist.discipline}</p>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-[#F4F1EA]/90">
            {artist.biography}
          </p>

          <blockquote className="mt-8 border-y border-[#F4F1EA]/10 py-5 font-serif text-2xl italic text-[#F4F1EA]/90">
            “{artist.statement}”
          </blockquote>
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            Associated Installations
          </h2>
          <div className="mt-5 space-y-4">
            {works.map((work) => (
              <div key={work.slug} className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-5">
                <p className="font-mono text-xs text-[#A7ADB8]">{work.accessionNumber}</p>
                <h3 className="mt-1 font-serif text-2xl text-[#F4F1EA]">{work.title}</h3>
                <p className="mt-2 text-xs text-[#A7ADB8]">{work.shortSummary}</p>
                <div className="mt-4 flex gap-5 text-xs">
                  <MuseumLink to={`/artworks/${work.slug}`} className="text-[#F4F1EA] underline underline-offset-4">
                    Accession Dossier
                  </MuseumLink>
                  <MuseumLink
                    to={`/museum/${work.exhibitionSlug}/${work.slug}`}
                    className="text-[#6E92FF]"
                  >
                    Inspect in 3D →
                  </MuseumLink>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            Exhibition Appearances
          </h2>
          <div className="mt-5 space-y-4">
            {exhibitions.map((ex) => (
              <div key={ex.slug} className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-5">
                <p className="font-mono text-xs text-[#A7ADB8]">Wing {ex.index}</p>
                <h3 className="mt-1 font-serif text-2xl text-[#F4F1EA]">{ex.title}</h3>
                <p className="mt-2 text-xs text-[#A7ADB8]">{ex.shortDescription}</p>
                <MuseumLink
                  to={`/museum/${ex.slug}`}
                  className="mt-4 inline-block text-xs font-medium text-[#6E92FF]"
                >
                  Enter Exhibition →
                </MuseumLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
