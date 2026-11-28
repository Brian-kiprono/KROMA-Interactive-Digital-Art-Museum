import { JOURNAL_ENTRIES } from '../data/journal';
import { MuseumLink } from '../app/router';

export function JournalPage() {
  const [lead, ...secondary] = JOURNAL_ENTRIES;

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <header className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
          Publications &amp; Monographs
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Journal
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
          Curatorial essays, optical research notes, and real-time graphics monographs authored by KROMA fellows and resident artists.
        </p>
      </header>

      {/* Tier 1: Lead Monograph */}
      <article className="mt-12 grid grid-cols-1 items-stretch gap-8 border-b border-[#F4F1EA]/10 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-hidden border border-[#F4F1EA]/10 bg-[#0B0D13]">
          <img
            src={lead.image}
            alt={lead.imageCaption}
            referrerPolicy="no-referrer"
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#A7ADB8]">
              {lead.category} · {lead.publishedDate} · {lead.readTime}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-2 text-sm text-[#A7ADB8]">{lead.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/85">{lead.excerpt}</p>
          </div>
          <div className="mt-8">
            <MuseumLink
              to={`/journal/${lead.slug}`}
              className="inline-block border border-[#F4F1EA]/25 px-5 py-2.5 text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#6E92FF] hover:text-[#6E92FF]"
            >
              Read Full Monograph →
            </MuseumLink>
          </div>
        </div>
      </article>

      {/* Tier 2: Secondary Studies */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {secondary.map((entry) => (
          <article
            key={entry.slug}
            className="flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0B0D13] overflow-hidden"
          >
            <div>
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#F4F1EA]/10 bg-[#07080B]">
                <img
                  src={entry.image}
                  alt={entry.imageCaption}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-[#A7ADB8]">
                  {entry.category} · {entry.publishedDate} · {entry.readTime}
                </p>
                <h2 className="mt-3 font-serif text-2xl font-medium text-[#F4F1EA]">
                  {entry.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">{entry.excerpt}</p>
              </div>
            </div>
            <div className="border-t border-[#F4F1EA]/10 px-6 py-4">
              <MuseumLink
                to={`/journal/${entry.slug}`}
                className="text-xs font-medium text-[#6E92FF] hover:text-[#F4F1EA]"
              >
                Read Essay →
              </MuseumLink>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
