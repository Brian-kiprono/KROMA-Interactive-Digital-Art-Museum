import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getExhibitionBySlug } from '../data/exhibitions';
import { getArtworksByExhibition } from '../data/artworks';
import { getArtistBySlug } from '../data/artists';
import { MuseumLink } from '../app/router';

interface ExhibitionDetailPageProps {
  slug: string;
}

export function ExhibitionDetailPage({ slug }: ExhibitionDetailPageProps) {
  const exhibition = getExhibitionBySlug(slug);

  if (!exhibition) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-serif text-4xl text-[#F4F1EA]">Exhibition Not Found</h1>
        <p className="mt-4 text-sm text-[#A7ADB8]">
          The requested exhibition dossier could not be located in the KROMA archive.
        </p>
        <MuseumLink
          to="/exhibitions"
          className="mt-8 inline-block border border-[#F4F1EA]/25 px-5 py-2.5 text-xs uppercase tracking-wider text-[#F4F1EA]"
        >
          Return to Exhibitions
        </MuseumLink>
      </main>
    );
  }

  const works = getArtworksByExhibition(exhibition.slug);
  const artists = exhibition.featuredArtistSlugs
    .map((s) => getArtistBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <MuseumLink
        to="/exhibitions"
        className="inline-flex items-center gap-2 text-xs text-[#A7ADB8] hover:text-[#F4F1EA]"
      >
        <ArrowLeft size={14} />
        <span>All Exhibitions</span>
      </MuseumLink>

      <header className="mt-8 border-b border-[#F4F1EA]/10 pb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A7ADB8]">
          <span className="font-mono tabular-nums">Gallery {exhibition.index}</span>
          <span aria-hidden="true">·</span>
          <span>{exhibition.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{works.length} Installations</span>
        </div>

        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          {exhibition.title}
        </h1>
        <p className="mt-2 text-lg text-[#A7ADB8]">{exhibition.subtitle}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <MuseumLink
            to={`/museum/${exhibition.slug}`}
            className="inline-flex items-center gap-2 bg-[#F4F1EA] px-6 py-3 text-xs font-semibold tracking-wider text-[#07080B] uppercase transition-colors hover:bg-[#6E92FF]"
          >
            <span>Enter 3D Gallery</span>
            <ArrowRight size={14} />
          </MuseumLink>
        </div>
      </header>

      <section className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
            Curatorial Statement
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-[#F4F1EA]/90">
            {exhibition.curatorialEssay}
          </p>
        </div>

        <div className="lg:col-span-5 border border-[#F4F1EA]/10 bg-[#0B0D13] p-6">
          <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            Participating Artists
          </h2>
          <ul className="mt-4 space-y-4">
            {artists.map((artist) => (
              <li key={artist.slug} className="border-b border-[#F4F1EA]/10 pb-4 last:border-b-0 last:pb-0">
                <MuseumLink
                  to={`/artists/${artist.slug}`}
                  className="font-serif text-xl text-[#F4F1EA] hover:text-[#6E92FF]"
                >
                  {artist.name}
                </MuseumLink>
                <p className="mt-1 text-xs text-[#A7ADB8]">{artist.discipline}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16 border-t border-[#F4F1EA]/10 pt-12">
        <h2 className="font-serif text-3xl font-medium text-[#F4F1EA]">
          Works in This Wing
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {works.map((work) => (
            <article
              key={work.slug}
              className="flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0B0D13] p-6"
            >
              <div>
                <p className="font-mono text-xs text-[#A7ADB8]">
                  {work.accessionNumber} · Work {work.number}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#F4F1EA]">{work.title}</h3>
                <p className="mt-1 text-xs text-[#A7ADB8]">
                  {work.artistName}, {work.year}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                  {work.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F4F1EA]/10 pt-4 text-xs">
                <MuseumLink
                  to={`/artworks/${work.slug}`}
                  className="text-[#A7ADB8] hover:text-[#F4F1EA]"
                >
                  Accession Dossier
                </MuseumLink>
                <MuseumLink
                  to={`/museum/${exhibition.slug}/${work.slug}`}
                  className="font-medium text-[#6E92FF] hover:text-[#F4F1EA]"
                >
                  Focus in 3D →
                </MuseumLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
