import { lazy, Suspense, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { getArtworkBySlug } from '../data/artworks';
import { MuseumCanvasShell } from '../scenes/MuseumCanvasShell';
import { MuseumLink } from '../app/router';
import { detectWebGLCapability } from '../config/performance';
import type { PerformanceQuality } from '../types/museum';

const SingleArtworkStage = lazy(() => import('../scenes/SingleArtworkStage'));

interface ArtworkDetailPageProps {
  slug: string;
  quality: PerformanceQuality;
  reducedMotion: boolean;
}

export function ArtworkDetailPage({
  slug,
  quality,
  reducedMotion,
}: ArtworkDetailPageProps) {
  const artwork = getArtworkBySlug(slug);
  const [interactionTrigger, setInteractionTrigger] = useState(0);
  const capability = useMemo(() => detectWebGLCapability(), []);

  if (!artwork) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-serif text-4xl text-[#F4F1EA]">Accession Record Not Found</h1>
        <MuseumLink
          to="/exhibitions"
          className="mt-8 inline-block border border-[#F4F1EA]/25 px-5 py-2.5 text-xs uppercase tracking-wider text-[#F4F1EA]"
        >
          Browse Exhibitions
        </MuseumLink>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="flex items-center justify-between gap-4">
        <MuseumLink
          to={`/exhibitions/${artwork.exhibitionSlug}`}
          className="inline-flex items-center gap-2 text-xs text-[#A7ADB8] hover:text-[#F4F1EA]"
        >
          <ArrowLeft size={14} />
          <span>Back to {artwork.exhibitionTitle}</span>
        </MuseumLink>
        <span className="font-mono text-xs text-[#A7ADB8]">{artwork.accessionNumber}</span>
      </div>

      {/* Interactive Isolated 3D Inspection Stage */}
      <section className="mt-6 border border-[#F4F1EA]/15 bg-[#07080B]">
        <div className="relative h-[54vh] min-h-[380px] w-full overflow-hidden">
          <MuseumCanvasShell
            quality={quality}
            backgroundColor="#07080B"
            fogColor="#07080B"
            fogDensity={0.03}
            cameraPosition={[0, 2.35, 5.4]}
            cameraFov={44}
            fallbackTitle={artwork.title}
            fallbackDescription={artwork.altDescription}
          >
            <Suspense fallback={null}>
              <SingleArtworkStage
                artworkSlug={artwork.slug}
                accentHex={artwork.accentHex}
                quality={quality}
                reducedMotion={reducedMotion}
                isSoftwareGl={capability.isSoftwareGl}
                interactionTrigger={interactionTrigger}
              />
            </Suspense>
          </MuseumCanvasShell>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/10 bg-[#0B0D13] px-5 py-3.5">
          <p className="text-xs text-[#A7ADB8]">{artwork.interactionHint}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setInteractionTrigger((c) => c + 1)}
              className="inline-flex items-center gap-1.5 border border-[#6E92FF]/50 bg-[#6E92FF]/15 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:bg-[#6E92FF]/30 whitespace-nowrap shrink-0"
            >
              <Sparkles size={13} />
              <span>{artwork.interactionLabel}</span>
            </button>
            <MuseumLink
              to={`/museum/${artwork.exhibitionSlug}/${artwork.slug}`}
              className="inline-flex items-center gap-1.5 bg-[#F4F1EA] px-4 py-2 text-xs font-semibold text-[#07080B] uppercase hover:bg-[#6E92FF] whitespace-nowrap shrink-0"
            >
              <span>Open in Wing</span>
              <ArrowRight size={13} />
            </MuseumLink>
          </div>
        </div>
      </section>

      {/* Accession Metadata Grid & Editorial Commentary */}
      <section className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[#6E92FF] uppercase">
            Installation {artwork.number}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
            {artwork.title}
          </h1>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-[#F4F1EA]/90">
            {artwork.description}
          </p>

          <h2 className="mt-10 font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            Curatorial Context
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#A7ADB8]">
            {artwork.curatorialNote}
          </p>

          <h2 className="mt-8 font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
            Shader &amp; Spatial Architecture
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#A7ADB8]">
            {artwork.technicalNote}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-[#F4F1EA]/10 bg-[#0B0D13] p-6">
            <h2 className="font-mono text-xs tracking-widest text-[#A7ADB8] uppercase">
              Accession Record
            </h2>
            <dl className="mt-5 divide-y divide-[#F4F1EA]/10 text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A7ADB8]">Accession No.</dt>
                <dd className="font-mono tabular-nums text-[#F4F1EA]">{artwork.accessionNumber}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A7ADB8]">Artist</dt>
                <dd>
                  <MuseumLink
                    to={`/artists/${artwork.artistSlug}`}
                    className="text-[#F4F1EA] underline underline-offset-4 hover:text-[#6E92FF]"
                  >
                    {artwork.artistName}
                  </MuseumLink>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A7ADB8]">Year</dt>
                <dd className="font-mono tabular-nums text-[#F4F1EA]">{artwork.year}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-[#A7ADB8]">Gallery</dt>
                <dd>
                  <MuseumLink
                    to={`/exhibitions/${artwork.exhibitionSlug}`}
                    className="text-[#F4F1EA] hover:text-[#6E92FF]"
                  >
                    {artwork.exhibitionTitle}
                  </MuseumLink>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-[#A7ADB8]">Medium &amp; Stack</dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#F4F1EA]">{artwork.medium}</dd>
              </div>
              <div className="py-3">
                <dt className="text-[#A7ADB8]">Spatial Scale</dt>
                <dd className="mt-1 font-mono text-xs text-[#F4F1EA]">{artwork.dimensions}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
