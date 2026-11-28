import { ArrowLeft } from 'lucide-react';
import { getJournalBySlug } from '../data/journal';
import { MuseumLink } from '../app/router';

interface JournalDetailPageProps {
  slug: string;
}

export function JournalDetailPage({ slug }: JournalDetailPageProps) {
  const entry = getJournalBySlug(slug);

  if (!entry) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-serif text-4xl text-[#F4F1EA]">Monograph Not Found</h1>
        <MuseumLink
          to="/journal"
          className="mt-8 inline-block border border-[#F4F1EA]/25 px-5 py-2.5 text-xs uppercase tracking-wider text-[#F4F1EA]"
        >
          Return to Journal
        </MuseumLink>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-16 md:px-8">
      <MuseumLink
        to="/journal"
        className="inline-flex items-center gap-2 text-xs text-[#A7ADB8] hover:text-[#F4F1EA]"
      >
        <ArrowLeft size={14} />
        <span>All Monographs</span>
      </MuseumLink>

      <header className="mt-8 border-b border-[#F4F1EA]/10 pb-8">
        <p className="text-xs text-[#A7ADB8]">
          {entry.volume} · {entry.publishedDate} · {entry.readTime}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          {entry.title}
        </h1>
        <p className="mt-3 text-base text-[#A7ADB8]">{entry.subtitle}</p>
        <p className="mt-4 text-xs text-[#6E92FF]">By {entry.author}</p>
      </header>

      <figure className="mt-8 overflow-hidden border border-[#F4F1EA]/10 bg-[#0B0D13]">
        <img
          src={entry.image}
          alt={entry.imageCaption}
          referrerPolicy="no-referrer"
          className="aspect-[16/10] w-full object-cover"
        />
        <figcaption className="border-t border-[#F4F1EA]/10 px-4 py-3 font-serif text-xs italic text-[#A7ADB8]">
          {entry.imageCaption}
        </figcaption>
      </figure>

      <article className="mx-auto mt-10 max-w-prose space-y-6 text-base leading-[1.8] text-[#F4F1EA]/90">
        {entry.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className={
              idx === 0
                ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#F4F1EA]'
                : ''
            }
          >
            {p}
          </p>
        ))}

        <blockquote className="my-10 border-y border-[#F4F1EA]/15 py-6 font-serif text-2xl italic leading-snug text-[#F4F1EA]">
          “{entry.pullQuote}”
        </blockquote>
      </article>
    </main>
  );
}
