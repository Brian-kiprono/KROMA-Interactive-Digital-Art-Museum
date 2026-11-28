import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import gsap from 'gsap';
import { MuseumCanvasShell } from '../scenes/MuseumCanvasShell';
import { EXHIBITIONS } from '../data/exhibitions';
import { ARTWORKS } from '../data/artworks';
import { JOURNAL_ENTRIES } from '../data/journal';
import { MuseumLink, useRouter } from '../app/router';
import type { PerformanceQuality } from '../types/museum';

const EntranceScene = lazy(() => import('../scenes/EntranceScene'));

interface HomePageProps {
  quality: PerformanceQuality;
  reducedMotion: boolean;
}

export function HomePage({ quality, reducedMotion }: HomePageProps) {
  const { navigate } = useRouter();
  const heroTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !heroTextRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, heroTextRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <main>
      {/* Hero: Full-Viewport Live 3D Museum Atrium */}
      <section className="relative h-[88vh] min-h-[580px] w-full overflow-hidden border-b border-[#F4F1EA]/10 bg-[#07080B]">
        <div className="absolute inset-0">
          <MuseumCanvasShell
            quality={quality}
            backgroundColor="#07080B"
            fogColor="#07080B"
            fogDensity={0.036}
            cameraPosition={[0, 2.4, 7.6]}
            cameraFov={44}
            fallbackTitle="KROMA Entrance Atrium"
            fallbackDescription="An unbroken silver hyperbolic ribbon hovers above obsidian basalt inside the museum atrium."
          >
            <Suspense fallback={null}>
              <EntranceScene
                quality={quality}
                reducedMotion={reducedMotion}
                onSelectHero={() => navigate('/museum/the-void/infinite-form')}
              />
            </Suspense>
          </MuseumCanvasShell>
        </div>

        {/* Contrast Gradient Scrim for Editorial Legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/25 to-[#07080B]/40" />

        <div
          ref={heroTextRef}
          className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-12 md:px-8 md:pb-16"
        >
          <p className="hero-reveal font-mono text-xs tracking-[0.22em] text-[#A7ADB8] uppercase">
            Permanent &amp; Spatial Collection · 2026
          </p>
          <h1 className="hero-reveal mt-3 max-w-3xl font-serif text-4xl leading-[1.06] font-medium text-[#F4F1EA] sm:text-5xl lg:text-6xl">
            Where computation settles into architecture.
          </h1>
          <p className="hero-reveal mt-4 max-w-xl text-sm leading-relaxed text-[#F4F1EA]/80 sm:text-base">
            KROMA is a living digital art museum composed of six spatial galleries and eight reactive GLSL installations. Move freely between liquid metallurgy, dichroic optics, and algorithmic morphogenesis.
          </p>

          <div className="hero-reveal pointer-events-auto mt-7 flex flex-wrap items-center gap-4">
            <MuseumLink
              to="/museum"
              className="inline-flex items-center gap-2 bg-[#F4F1EA] px-6 py-3 text-xs font-semibold tracking-wider text-[#07080B] uppercase transition-colors hover:bg-[#6E92FF] whitespace-nowrap shrink-0"
            >
              <span>Enter Museum</span>
              <ArrowRight size={14} />
            </MuseumLink>

            <MuseumLink
              to="/exhibitions"
              className="inline-flex items-center gap-2 border border-[#F4F1EA]/25 bg-[#07080B]/85 px-5 py-3 text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#6E92FF] hover:text-[#6E92FF] whitespace-nowrap shrink-0"
            >
              <Compass size={14} />
              <span>Browse Six Galleries</span>
            </MuseumLink>
          </div>
        </div>
      </section>

      {/* Operational Utility Ribbon */}
      <section className="border-b border-[#F4F1EA]/10 bg-[#0B0D13]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 text-xs text-[#A7ADB8] md:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span>Hours: Open Continuously</span>
            <span aria-hidden="true">·</span>
            <span>Admission: Free Public Access</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">6 Galleries / 8 Interactive Works</span>
          </div>
          <MuseumLink
            to="/visit"
            className="font-medium text-[#F4F1EA] underline underline-offset-4 hover:text-[#6E92FF] whitespace-nowrap shrink-0"
          >
            Visitor &amp; Keyboard Guide
          </MuseumLink>
        </div>
      </section>

      {/* Curated Exhibitions Directory Preview */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F4F1EA]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
              Architectural Sequence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
              Current Exhibitions
            </h2>
          </div>
          <MuseumLink
            to="/exhibitions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A7ADB8] hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
          >
            <span>View Full Directory</span>
            <ArrowRight size={14} />
          </MuseumLink>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {EXHIBITIONS.map((ex) => (
            <article
              key={ex.slug}
              className="group flex flex-col justify-between border border-[#F4F1EA]/10 bg-[#0C0E14] p-6 transition-colors hover:border-[#6E92FF]/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A7ADB8]">
                  <span className="font-mono tabular-nums">Wing {ex.index}</span>
                  <span>{ex.category}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#F4F1EA]">
                  {ex.title}
                </h3>
                <p className="mt-1 text-xs text-[#A7ADB8]">{ex.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                  {ex.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F4F1EA]/10 pt-4 text-xs">
                <span className="font-mono tabular-nums text-[#A7ADB8]">
                  {ex.artworkSlugs.length} {ex.artworkSlugs.length === 1 ? 'Work' : 'Works'}
                </span>
                <div className="flex items-center gap-4">
                  <MuseumLink
                    to={`/exhibitions/${ex.slug}`}
                    className="text-[#A7ADB8] hover:text-[#F4F1EA]"
                  >
                    Dossier
                  </MuseumLink>
                  <MuseumLink
                    to={`/museum/${ex.slug}`}
                    className="font-medium text-[#6E92FF] hover:text-[#F4F1EA]"
                  >
                    Enter Room →
                  </MuseumLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Installations Catalog Table */}
      <section className="border-t border-[#F4F1EA]/10 bg-[#090B10]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-[#A68BFF] uppercase">
              Collection Index
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
              Eight Interactive Installations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">
              Each installation pairs original procedural geometry with real-time GLSL shaders, pointer responsiveness, and dedicated spatial acoustics.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#F4F1EA]/10 border-y border-[#F4F1EA]/10">
            {ARTWORKS.map((art) => (
              <div
                key={art.slug}
                className="grid grid-cols-1 items-center gap-3 py-4 md:grid-cols-12 md:gap-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#A7ADB8] md:col-span-1">
                  {art.number}
                </span>
                <div className="md:col-span-4">
                  <MuseumLink
                    to={`/artworks/${art.slug}`}
                    className="font-serif text-xl text-[#F4F1EA] hover:text-[#6E92FF] transition-colors"
                  >
                    {art.title}
                  </MuseumLink>
                </div>
                <div className="text-sm text-[#A7ADB8] md:col-span-3">
                  <MuseumLink to={`/artists/${art.artistSlug}`} className="hover:text-[#F4F1EA]">
                    {art.artistName}
                  </MuseumLink>
                </div>
                <div className="text-xs text-[#A7ADB8] md:col-span-2">{art.exhibitionTitle}</div>
                <div className="flex justify-start md:col-span-2 md:justify-end">
                  <MuseumLink
                    to={`/museum/${art.exhibitionSlug}/${art.slug}`}
                    className="text-xs font-medium text-[#6E92FF] hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
                  >
                    Inspect in 3D →
                  </MuseumLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal Lead */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 overflow-hidden border border-[#F4F1EA]/10 bg-[#0C0E14]">
            <img
              src={JOURNAL_ENTRIES[0].image}
              alt={JOURNAL_ENTRIES[0].imageCaption}
              referrerPolicy="no-referrer"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs text-[#A7ADB8]">
                {JOURNAL_ENTRIES[0].category} · {JOURNAL_ENTRIES[0].publishedDate} ·{' '}
                {JOURNAL_ENTRIES[0].readTime}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#F4F1EA]">
                {JOURNAL_ENTRIES[0].title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7ADB8]">
                {JOURNAL_ENTRIES[0].excerpt}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <MuseumLink
                to={`/journal/${JOURNAL_ENTRIES[0].slug}`}
                className="border border-[#F4F1EA]/25 px-5 py-2.5 text-xs font-medium tracking-wider text-[#F4F1EA] uppercase transition-colors hover:border-[#6E92FF] hover:text-[#6E92FF] whitespace-nowrap shrink-0"
              >
                Read Essay
              </MuseumLink>
              <MuseumLink
                to="/journal"
                className="text-xs text-[#A7ADB8] hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
              >
                All Monographs →
              </MuseumLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
