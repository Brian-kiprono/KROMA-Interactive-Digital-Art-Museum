import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { RouteName } from '../types/museum';
import { getExhibitionBySlug } from '../data/exhibitions';
import { getArtworkBySlug } from '../data/artworks';
import { getArtistBySlug } from '../data/artists';
import { getJournalBySlug } from '../data/journal';
import { BRAND_CONFIG } from '../config/brand';

export interface ParsedRoute {
  name: RouteName;
  path: string;
  params: {
    slug?: string;
    exhibitionSlug?: string;
    artworkSlug?: string;
  };
}

export function parsePath(pathname: string): ParsedRoute {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) {
    return { name: 'home', path: '/', params: {} };
  }

  const head = parts[0];
  if (head === 'museum') {
    return {
      name: 'museum',
      path: clean,
      params: {
        exhibitionSlug: parts[1] || 'the-void',
        artworkSlug: parts[2],
      },
    };
  }
  if (head === 'exhibitions') {
    return parts[1]
      ? { name: 'exhibition-detail', path: clean, params: { slug: parts[1] } }
      : { name: 'exhibitions', path: clean, params: {} };
  }
  if (head === 'artists') {
    return parts[1]
      ? { name: 'artist-detail', path: clean, params: { slug: parts[1] } }
      : { name: 'artists', path: clean, params: {} };
  }
  if (head === 'artworks' && parts[1]) {
    return { name: 'artwork-detail', path: clean, params: { slug: parts[1] } };
  }
  if (head === 'journal') {
    return parts[1]
      ? { name: 'journal-detail', path: clean, params: { slug: parts[1] } }
      : { name: 'journal', path: clean, params: {} };
  }
  if (head === 'about') return { name: 'about', path: clean, params: {} };
  if (head === 'visit') return { name: 'visit', path: clean, params: {} };
  if (head === 'contact') return { name: 'contact', path: clean, params: {} };

  return { name: 'home', path: '/', params: {} };
}

function updateDocumentMeta(route: ParsedRoute): void {
  let title: string = `${BRAND_CONFIG.name} — Interactive Digital Art Museum`;
  let description: string = BRAND_CONFIG.shortTagline;

  switch (route.name) {
    case 'museum': {
      const ex = getExhibitionBySlug(route.params.exhibitionSlug || 'the-void');
      if (ex) {
        title = `${ex.title} — ${BRAND_CONFIG.name} Museum`;
        description = ex.shortDescription;
      }
      break;
    }
    case 'exhibitions':
      title = `Exhibitions — ${BRAND_CONFIG.name}`;
      description = 'Explore six architectural 3D exhibition rooms across light, ferrofluid metallurgy, and morphogenesis.';
      break;
    case 'exhibition-detail': {
      const ex = route.params.slug ? getExhibitionBySlug(route.params.slug) : undefined;
      if (ex) {
        title = `${ex.title} — Exhibitions — ${BRAND_CONFIG.name}`;
        description = ex.shortDescription;
      }
      break;
    }
    case 'artists':
      title = `Artists — ${BRAND_CONFIG.name}`;
      description = 'Directory of contemporary digital sculptors, shader architects, and spatial designers at KROMA.';
      break;
    case 'artist-detail': {
      const artist = route.params.slug ? getArtistBySlug(route.params.slug) : undefined;
      if (artist) {
        title = `${artist.name} — Artists — ${BRAND_CONFIG.name}`;
        description = artist.shortBio;
      }
      break;
    }
    case 'artwork-detail': {
      const art = route.params.slug ? getArtworkBySlug(route.params.slug) : undefined;
      if (art) {
        title = `${art.title} — ${art.artistName} — ${BRAND_CONFIG.name}`;
        description = art.shortSummary;
      }
      break;
    }
    case 'journal':
      title = `Journal & Monographs — ${BRAND_CONFIG.name}`;
      description = 'Curatorial essays and technical studies on real-time GLSL sculpture and virtual architecture.';
      break;
    case 'journal-detail': {
      const entry = route.params.slug ? getJournalBySlug(route.params.slug) : undefined;
      if (entry) {
        title = `${entry.title} — Journal — ${BRAND_CONFIG.name}`;
        description = entry.excerpt;
      }
      break;
    }
    case 'about':
      title = `About — ${BRAND_CONFIG.name}`;
      description = 'Institutional overview, architectural philosophy, and technical methodology of KROMA.';
      break;
    case 'visit':
      title = `Visit & Accessibility — ${BRAND_CONFIG.name}`;
      description = 'Visitor guide, keyboard shortcuts, performance modes, and accessibility documentation.';
      break;
    case 'contact':
      title = `Contact — ${BRAND_CONFIG.name}`;
      description = 'Connect with KROMA curatorial, press, and architectural fellowships.';
      break;
  }

  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
}

interface RouterContextValue {
  route: ParsedRoute;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: { name: 'home', path: '/', params: {} },
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parsePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    updateDocumentMeta(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const next = parsePath(to);
    if (options?.replace) {
      window.history.replaceState({}, '', to);
    } else if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(next);
    if (!to.startsWith('/museum')) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps {
  to: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
}

export function MuseumLink({ to, className = '', children, ariaLabel, onClick }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
