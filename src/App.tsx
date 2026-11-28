import { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './app/router';
import { Header } from './components/navigation/Header';
import { Footer } from './components/layout/Footer';
import { MuseumLoader } from './components/loading/MuseumLoader';
import { HomePage } from './pages/HomePage';
import { MuseumPage } from './pages/MuseumPage';
import { ExhibitionsPage } from './pages/ExhibitionsPage';
import { ExhibitionDetailPage } from './pages/ExhibitionDetailPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { ArtistDetailPage } from './pages/ArtistDetailPage';
import { ArtworkDetailPage } from './pages/ArtworkDetailPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { VisitPage } from './pages/VisitPage';
import { ContactPage } from './pages/ContactPage';
import { getInitialQualityProfile, prefersReducedMotion } from './config/performance';
import type { PerformanceQuality } from './types/museum';

function MuseumShell() {
  const { route } = useRouter();
  const [quality, setQuality] = useState<PerformanceQuality>(() => getInitialQualityProfile());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [loaderDismissed, setLoaderDismissed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const isImmersiveMuseum = route.name === 'museum';

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage quality={quality} reducedMotion={reducedMotion} />;
      case 'museum':
        return (
          <MuseumPage
            exhibitionSlug={route.params.exhibitionSlug}
            artworkSlug={route.params.artworkSlug}
            quality={quality}
            reducedMotion={reducedMotion}
            onChangeQuality={setQuality}
          />
        );
      case 'exhibitions':
        return <ExhibitionsPage />;
      case 'exhibition-detail':
        return <ExhibitionDetailPage slug={route.params.slug || ''} />;
      case 'artists':
        return <ArtistsPage />;
      case 'artist-detail':
        return <ArtistDetailPage slug={route.params.slug || ''} />;
      case 'artwork-detail':
        return (
          <ArtworkDetailPage
            slug={route.params.slug || ''}
            quality={quality}
            reducedMotion={reducedMotion}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'journal':
        return <JournalPage />;
      case 'journal-detail':
        return <JournalDetailPage slug={route.params.slug || ''} />;
      case 'visit':
        return <VisitPage quality={quality} onChangeQuality={setQuality} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage quality={quality} reducedMotion={reducedMotion} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07080B] text-[#F4F1EA]">
      {!loaderDismissed && (
        <MuseumLoader
          reducedMotion={reducedMotion}
          onComplete={() => setLoaderDismissed(true)}
        />
      )}

      <Header immersive={isImmersiveMuseum} />
      <div className={isImmersiveMuseum ? 'pt-[57px] flex-1' : 'flex-1'}>
        {renderPage()}
      </div>
      {!isImmersiveMuseum && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <MuseumShell />
    </RouterProvider>
  );
}
