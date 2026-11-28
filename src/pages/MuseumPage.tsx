import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { EXHIBITIONS, getExhibitionBySlug } from '../data/exhibitions';
import { getArtworkBySlug, getArtworksByExhibition } from '../data/artworks';
import { MuseumCanvasShell } from '../scenes/MuseumCanvasShell';
import { CameraRig } from '../scenes/CameraRig';
import { MuseumBottomDock } from '../components/overlays/MuseumBottomDock';
import { ArtworkDetailDrawer } from '../components/overlays/ArtworkDetailDrawer';
import { useRouter } from '../app/router';
import { detectWebGLCapability } from '../config/performance';
import { audioEngine } from '../utils/audioEngine';
import type { PerformanceQuality } from '../types/museum';

const VoidGallery = lazy(() => import('../scenes/VoidGallery'));
const LiquidGallery = lazy(() => import('../scenes/LiquidGallery'));
const ChromaticChamber = lazy(() => import('../scenes/ChromaticChamber'));
const OrganicGarden = lazy(() => import('../scenes/OrganicGarden'));
const LightArchive = lazy(() => import('../scenes/LightArchive'));
const InfiniteCorridor = lazy(() => import('../scenes/InfiniteCorridor'));

interface MuseumPageProps {
  exhibitionSlug?: string;
  artworkSlug?: string;
  quality: PerformanceQuality;
  reducedMotion: boolean;
  onChangeQuality: (q: PerformanceQuality) => void;
}

export function MuseumPage({
  exhibitionSlug = 'the-void',
  artworkSlug,
  quality,
  reducedMotion,
  onChangeQuality,
}: MuseumPageProps) {
  const { navigate } = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const activeExhibition = getExhibitionBySlug(exhibitionSlug) ?? EXHIBITIONS[0];
  const roomArtworks = useMemo(
    () => getArtworksByExhibition(activeExhibition.slug),
    [activeExhibition.slug]
  );

  const focusedArtwork = useMemo(() => {
    if (!artworkSlug) return null;
    const art = getArtworkBySlug(artworkSlug);
    if (art && art.exhibitionSlug === activeExhibition.slug) return art;
    return null;
  }, [artworkSlug, activeExhibition.slug]);

  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(audioEngine.enabled);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [interactionTrigger, setInteractionTrigger] = useState(0);

  const capability = useMemo(() => detectWebGLCapability(), []);

  // Room transition veil + ambient audio pitch glide
  useEffect(() => {
    audioEngine.setRoomTone(activeExhibition.ambientFrequencyHz);
    audioEngine.playTransitionSwell();

    if (!reducedMotion && veilRef.current) {
      gsap.fromTo(
        veilRef.current,
        { opacity: 0.85 },
        { opacity: 0, duration: 0.7, ease: 'power2.out', clearProps: 'opacity' }
      );
    }
  }, [activeExhibition.slug, activeExhibition.ambientFrequencyHz, reducedMotion]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleSelectExhibition = useCallback(
    (slug: string) => {
      setDrawerOpen(false);
      navigate(`/museum/${slug}`);
    },
    [navigate]
  );

  const handleSelectArtwork = useCallback(
    (slug: string | null) => {
      if (!slug) {
        navigate(`/museum/${activeExhibition.slug}`);
      } else {
        navigate(`/museum/${activeExhibition.slug}/${slug}`);
        setDrawerOpen(true);
      }
    },
    [navigate, activeExhibition.slug]
  );

  const handleCycleArtwork = useCallback(
    (dir: -1 | 1) => {
      if (roomArtworks.length === 0) return;
      if (!focusedArtwork) {
        handleSelectArtwork(roomArtworks[0].slug);
        return;
      }
      const idx = roomArtworks.findIndex((a) => a.slug === focusedArtwork.slug);
      const nextIdx = (idx + dir + roomArtworks.length) % roomArtworks.length;
      handleSelectArtwork(roomArtworks[nextIdx].slug);
    },
    [roomArtworks, focusedArtwork, handleSelectArtwork]
  );

  const handleTriggerInteract = useCallback(() => {
    setInteractionTrigger((c) => c + 1);
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = audioEngine.toggle(activeExhibition.ambientFrequencyHz);
    setSoundEnabled(next);
  }, [activeExhibition.ambientFrequencyHz]);

  const handleToggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        if (EXHIBITIONS[idx]) handleSelectExhibition(EXHIBITIONS[idx].slug);
      } else if (e.key === 'ArrowRight') {
        handleCycleArtwork(1);
      } else if (e.key === 'ArrowLeft') {
        handleCycleArtwork(-1);
      } else if (e.code === 'Space') {
        e.preventDefault();
        handleTriggerInteract();
      } else if (e.key.toLowerCase() === 'i') {
        setDrawerOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'h') {
        setDockCollapsed((c) => !c);
      } else if (e.key.toLowerCase() === 'm') {
        handleToggleSound();
      } else if (e.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
      } else if (e.key === 'Escape') {
        if (drawerOpen) setDrawerOpen(false);
        else if (focusedArtwork) handleSelectArtwork(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    drawerOpen,
    focusedArtwork,
    handleCycleArtwork,
    handleSelectArtwork,
    handleSelectExhibition,
    handleToggleFullscreen,
    handleToggleSound,
    handleTriggerInteract,
  ]);

  const activeCameraPreset = focusedArtwork
    ? focusedArtwork.focusCamera
    : activeExhibition.overviewCamera;

  const renderActiveRoom = () => {
    const props = {
      quality,
      reducedMotion,
      focusedArtworkSlug: focusedArtwork?.slug ?? null,
      interactionTrigger,
      onSelectArtwork: (slug: string) => handleSelectArtwork(slug),
    };

    switch (activeExhibition.slug) {
      case 'the-void':
        return <VoidGallery {...props} />;
      case 'liquid-gallery':
        return <LiquidGallery {...props} />;
      case 'chromatic-chamber':
        return <ChromaticChamber {...props} />;
      case 'organic-garden':
        return <OrganicGarden {...props} />;
      case 'light-archive':
        return <LightArchive {...props} />;
      case 'infinite-corridor':
        return <InfiniteCorridor {...props} />;
      default:
        return <VoidGallery {...props} />;
    }
  };

  return (
    <main
      ref={containerRef}
      className="relative h-[calc(100vh-57px)] min-h-[540px] w-full overflow-hidden bg-[#07080B]"
    >
      {/* Top-Left Subtle Exhibition Placard */}
      <div className="pointer-events-none fixed top-20 left-4 z-15 md:left-8">
        <p className="font-mono text-[11px] tracking-widest text-[#A7ADB8] uppercase">
          Gallery {activeExhibition.index} · {activeExhibition.category}
        </p>
        <h1 className="mt-1 font-serif text-2xl font-medium text-[#F4F1EA] sm:text-3xl">
          {activeExhibition.title}
        </h1>
        <p className="mt-0.5 text-xs text-[#A7ADB8]">
          {focusedArtwork ? `Focused: ${focusedArtwork.title}` : 'Drag to orbit · Scroll to zoom · Click sculpture'}
        </p>
      </div>

      {/* Live 3D Exhibition Room */}
      <MuseumCanvasShell
        quality={quality}
        backgroundColor={activeExhibition.atmosphereColor}
        fogColor={activeExhibition.fogHex}
        fogDensity={0.028}
        cameraPosition={activeExhibition.overviewCamera.position}
        cameraFov={activeExhibition.overviewCamera.fov}
        fallbackImage={activeExhibition.previewImage}
        fallbackTitle={activeExhibition.title}
        fallbackDescription={activeExhibition.shortDescription}
      >
        <Suspense fallback={null}>
          {renderActiveRoom()}
          <CameraRig
            preset={activeCameraPreset}
            bounds={activeExhibition.cameraBounds}
            reducedMotion={reducedMotion}
            isSoftwareGl={capability.isSoftwareGl}
          />
        </Suspense>
      </MuseumCanvasShell>

      {/* Smooth Room Switch Veil */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[#07080B] opacity-0"
      />

      {/* Contextual Artwork Detail Drawer */}
      <ArtworkDetailDrawer
        artwork={focusedArtwork}
        exhibition={activeExhibition}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Unified Collapsible Bottom Dock */}
      <MuseumBottomDock
        activeExhibition={activeExhibition}
        roomArtworks={roomArtworks}
        focusedArtwork={focusedArtwork}
        collapsed={dockCollapsed}
        soundEnabled={soundEnabled}
        isFullscreen={isFullscreen}
        quality={quality}
        drawerOpen={drawerOpen}
        onToggleCollapse={() => setDockCollapsed((c) => !c)}
        onSelectExhibition={handleSelectExhibition}
        onSelectArtwork={handleSelectArtwork}
        onCycleArtwork={handleCycleArtwork}
        onTriggerInteract={handleTriggerInteract}
        onToggleDrawer={() => setDrawerOpen((o) => !o)}
        onToggleSound={handleToggleSound}
        onToggleFullscreen={handleToggleFullscreen}
        onChangeQuality={onChangeQuality}
      />
    </main>
  );
}
