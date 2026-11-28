export type RouteName =
  | 'home'
  | 'museum'
  | 'exhibitions'
  | 'exhibition-detail'
  | 'artists'
  | 'artist-detail'
  | 'artwork-detail'
  | 'about'
  | 'journal'
  | 'journal-detail'
  | 'visit'
  | 'contact';

export type PerformanceQuality = 'high' | 'balanced' | 'performance';

export type ExhibitionCategory =
  | 'Metallurgy & Fluid'
  | 'Chromatic Optics'
  | 'Morphogenesis'
  | 'Luminance & Spatial';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

export interface Artwork {
  slug: string;
  number: string;
  accessionNumber: string;
  title: string;
  artistSlug: string;
  artistName: string;
  year: string;
  medium: string;
  dimensions: string;
  exhibitionSlug: string;
  exhibitionTitle: string;
  shortSummary: string;
  description: string;
  curatorialNote: string;
  technicalNote: string;
  interactionHint: string;
  interactionLabel: string;
  altDescription: string;
  accentHex: string;
  positionInRoom: [number, number, number];
  focusCamera: CameraPreset;
}

export interface Exhibition {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ExhibitionCategory;
  shortDescription: string;
  curatorialEssay: string;
  atmosphereColor: string;
  accentHex: string;
  fogHex: string;
  artworkSlugs: string[];
  featuredArtistSlugs: string[];
  overviewCamera: CameraPreset;
  cameraBounds: {
    minDistance: number;
    maxDistance: number;
    minPolarAngle: number;
    maxPolarAngle: number;
    minY: number;
  };
  ambientFrequencyHz: number;
  previewImage?: string;
}

export interface Artist {
  slug: string;
  name: string;
  nationality: string;
  birthYear: string;
  discipline: string;
  shortBio: string;
  biography: string;
  statement: string;
  artworkSlugs: string[];
  exhibitionSlugs: string[];
  monogramSeed: number;
  accentHex: string;
}

export interface JournalEntry {
  slug: string;
  volume: string;
  title: string;
  subtitle: string;
  author: string;
  publishedDate: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  imageCaption: string;
  paragraphs: string[];
  pullQuote: string;
}
