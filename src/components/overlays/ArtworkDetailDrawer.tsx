import { ArrowUpRight, X } from 'lucide-react';
import type { Artwork, Exhibition } from '../../types/museum';
import { MuseumLink } from '../../app/router';

interface ArtworkDetailDrawerProps {
  artwork: Artwork | null;
  exhibition: Exhibition;
  open: boolean;
  onClose: () => void;
}

export function ArtworkDetailDrawer({
  artwork,
  exhibition,
  open,
  onClose,
}: ArtworkDetailDrawerProps) {
  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-label={artwork ? `Details for ${artwork.title}` : `Curatorial notes for ${exhibition.title}`}
      className="fixed top-18 right-4 z-25 w-[calc(100vw-2rem)] max-w-sm border border-[#F4F1EA]/15 bg-[#0A0C12]/96 p-5 text-[#F4F1EA] shadow-2xl sm:right-6"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#F4F1EA]/10 pb-3">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-[#A7ADB8] uppercase">
            {artwork ? `${artwork.accessionNumber} · Work ${artwork.number}` : `Gallery ${exhibition.index}`}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[#F4F1EA]">
            {artwork ? artwork.title : exhibition.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close information panel"
          className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 text-[#A7ADB8] transition-colors hover:border-[#6E92FF] hover:text-[#F4F1EA]"
        >
          <X size={15} />
        </button>
      </div>

      {artwork ? (
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between text-xs text-[#A7ADB8]">
            <span>
              Artist:{' '}
              <MuseumLink
                to={`/artists/${artwork.artistSlug}`}
                className="text-[#F4F1EA] underline underline-offset-4 hover:text-[#6E92FF]"
              >
                {artwork.artistName}
              </MuseumLink>
            </span>
            <span className="font-mono tabular-nums">{artwork.year}</span>
          </div>

          <p className="text-xs leading-relaxed text-[#A7ADB8]">{artwork.medium}</p>
          <p className="leading-relaxed text-[#F4F1EA]/90">{artwork.description}</p>

          <div className="border-t border-[#F4F1EA]/10 pt-3">
            <p className="text-xs font-medium text-[#6E92FF]">Interaction</p>
            <p className="mt-1 text-xs leading-relaxed text-[#A7ADB8]">
              {artwork.interactionHint}
            </p>
          </div>

          <div className="pt-2">
            <MuseumLink
              to={`/artworks/${artwork.slug}`}
              className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/25 px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#6E92FF] hover:text-[#6E92FF]"
            >
              <span>Full Accession Dossier</span>
              <ArrowUpRight size={13} />
            </MuseumLink>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3 text-sm">
          <p className="text-xs uppercase tracking-wider text-[#6E92FF]">{exhibition.category}</p>
          <p className="leading-relaxed text-[#F4F1EA]/90">{exhibition.curatorialEssay}</p>
          <p className="text-xs leading-relaxed text-[#A7ADB8]">
            Select any installation using the bottom dock or click directly on a sculpture in the 3D space to inspect its accession record.
          </p>
        </div>
      )}
    </aside>
  );
}
