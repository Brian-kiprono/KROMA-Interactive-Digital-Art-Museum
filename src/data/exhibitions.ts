import type { Exhibition } from '../types/museum';

export const EXHIBITIONS: Exhibition[] = [
  {
    slug: 'the-void',
    index: '01',
    title: 'The Void',
    subtitle: 'Monumental Stillness & Orbital Fields',
    category: 'Luminance & Spatial',
    shortDescription:
      'A vast obsidian hall suspended between architecture and deep space, anchoring hyperbolic ribbons and gravimetric particle swarms.',
    curatorialEssay:
      'The Void inaugurates the spatial sequence of KROMA. Rather than treating emptiness as an absence of form, the chamber frames darkness as a tangible architectural volume. Vertical light apertures cut through matte basalt walls while two monumental works—Infinite Form and Particle Universe—suspend perception between mathematical permanence and weightless drift.',
    atmosphereColor: '#07080E',
    accentHex: '#6E92FF',
    fogHex: '#07080E',
    artworkSlugs: ['infinite-form', 'particle-universe'],
    featuredArtistSlugs: ['sora-takahashi', 'marek-lindholm'],
    overviewCamera: { position: [0, 3.4, 12.5], target: [0, 1.8, 0], fov: 46 },
    cameraBounds: {
      minDistance: 4.5,
      maxDistance: 17,
      minPolarAngle: 0.45,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 55,
    previewImage: '/src/assets/images/museum_atrium_fallback_1795904023823.jpg',
  },
  {
    slug: 'liquid-gallery',
    index: '02',
    title: 'The Liquid Gallery',
    subtitle: 'Ferrofluid Metallurgy & Surface Tension',
    category: 'Metallurgy & Fluid',
    shortDescription:
      'A circular basalt sanctuary dedicated to reactive liquid-metal sculpture, distorted studio reflections, and magnetic surface harmonics.',
    curatorialEssay:
      'Within The Liquid Gallery, metal abandons rigidity. A sunken reflective perimeter frames a brushed titanium colonnade, drawing all focus to Liquid Identity—a continuously deforming ferrofluid monolith whose skin responds to proximity and electromagnetic impulse.',
    atmosphereColor: '#0A0C12',
    accentHex: '#C8D3E6',
    fogHex: '#0A0C12',
    artworkSlugs: ['liquid-identity'],
    featuredArtistSlugs: ['elena-vance-kerr'],
    overviewCamera: { position: [0, 2.8, 8.8], target: [0, 1.8, 0], fov: 44 },
    cameraBounds: {
      minDistance: 3.6,
      maxDistance: 12.5,
      minPolarAngle: 0.4,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 65.4,
    previewImage: '/src/assets/images/journal_liquid_metallurgy_1795904024277.jpg',
  },
  {
    slug: 'chromatic-chamber',
    index: '03',
    title: 'The Chromatic Chamber',
    subtitle: 'Dichroic Optics & Interference Fields',
    category: 'Chromatic Optics',
    shortDescription:
      'An optical sanctuary of thin-film interference, translucent glass geometries, and reactive domain-warped pigment planes.',
    curatorialEssay:
      'Color inside The Chromatic Chamber does not coat surfaces—it emerges from angle, thickness, and wave interference. Chromatic Bloom hovers beside Living Canvas, staging a dialogue between three-dimensional optical refraction and procedural painterly fields.',
    atmosphereColor: '#0B0914',
    accentHex: '#A68BFF',
    fogHex: '#0B0914',
    artworkSlugs: ['chromatic-bloom', 'living-canvas'],
    featuredArtistSlugs: ['nadia-al-mansoor', 'clara-osei'],
    overviewCamera: { position: [0, 3.0, 11.2], target: [0, 1.7, 0], fov: 46 },
    cameraBounds: {
      minDistance: 4.0,
      maxDistance: 15,
      minPolarAngle: 0.45,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 73.4,
    previewImage: '/src/assets/images/journal_chromatic_optics_1795904025517.jpg',
  },
  {
    slug: 'organic-garden',
    index: '04',
    title: 'The Organic Garden',
    subtitle: 'Digital Morphogenesis & Living Membrane',
    category: 'Morphogenesis',
    shortDescription:
      'A serene atmospheric conservatory where algorithmic growth, harmonic vertex breathing, and drifting spore constellations converge.',
    curatorialEssay:
      'Replacing chlorophyll with procedural mathematics, The Organic Garden cultivates forms that expand, contract, and breathe according to coupled harmonic oscillators. Visitors move past monolithic slate stems toward Organic Pulse, whose translucent membrane ripples at the touch of a cursor.',
    atmosphereColor: '#070F0E',
    accentHex: '#5CE0B8',
    fogHex: '#070F0E',
    artworkSlugs: ['organic-pulse'],
    featuredArtistSlugs: ['kaito-mercer'],
    overviewCamera: { position: [0, 2.9, 9.2], target: [0, 1.8, 0], fov: 45 },
    cameraBounds: {
      minDistance: 3.6,
      maxDistance: 13,
      minPolarAngle: 0.42,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 82.4,
  },
  {
    slug: 'light-archive',
    index: '05',
    title: 'The Light Archive',
    subtitle: 'Linear Luminosity & Geometric Conduits',
    category: 'Luminance & Spatial',
    shortDescription:
      'An architectural vault traversed by calibrated filament trusses, pulsing vector planes, and mirrored zenithal apertures.',
    curatorialEssay:
      'In The Light Archive, illumination is treated as load-bearing material. Slender luminous beams articulate structural spans that shift phase as visitors inspect Light Architecture, translating invisible data rhythms into spatial cadence.',
    atmosphereColor: '#080A10',
    accentHex: '#7CC7FF',
    fogHex: '#080A10',
    artworkSlugs: ['light-architecture'],
    featuredArtistSlugs: ['sora-takahashi'],
    overviewCamera: { position: [0, 3.1, 10.0], target: [0, 2.0, 0], fov: 46 },
    cameraBounds: {
      minDistance: 4.0,
      maxDistance: 14,
      minPolarAngle: 0.4,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 98,
  },
  {
    slug: 'infinite-corridor',
    index: '06',
    title: 'The Infinite Corridor',
    subtitle: 'Repeating Monoliths & Perspective Illusion',
    category: 'Luminance & Spatial',
    shortDescription:
      'A rhythmic colonnade of sixteen monolithic arches receding into atmospheric mist, framing a crystalline constellation of fractured planes.',
    curatorialEssay:
      'Inspired by brutalist perspectives and recursive optical corridors, this wing stretches spatial depth beyond physical scale. At its focal threshold hovers Fractured Dimension—forty-eight rotating titanium and obsidian polyhedra suspended in counter-balanced orbital alignment.',
    atmosphereColor: '#09090D',
    accentHex: '#E5DFD3',
    fogHex: '#09090D',
    artworkSlugs: ['fractured-dimension'],
    featuredArtistSlugs: ['marek-lindholm'],
    overviewCamera: { position: [0, 2.7, 11.4], target: [0, 2.0, -2], fov: 48 },
    cameraBounds: {
      minDistance: 4.0,
      maxDistance: 16,
      minPolarAngle: 0.45,
      maxPolarAngle: Math.PI / 2 - 0.06,
      minY: 0.8,
    },
    ambientFrequencyHz: 61.7,
    previewImage: '/src/assets/images/about_pavilion_architecture_1795904025029.jpg',
  },
];

export function getExhibitionBySlug(slug: string): Exhibition | undefined {
  return EXHIBITIONS.find((e) => e.slug === slug);
}
