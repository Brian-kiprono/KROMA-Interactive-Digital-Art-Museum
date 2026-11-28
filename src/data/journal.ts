import type { JournalEntry } from '../types/museum';

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'architecture-of-weightless-matter',
    volume: 'Monograph 04 · Curatorial Essay',
    title: 'Architecture of Weightless Matter',
    subtitle: 'How real-time shaders turn computation into physical architectural presence',
    author: 'Dr. Astrid Lindqvist, Chief Curator',
    publishedDate: 'November 2026',
    readTime: '6 min read',
    category: 'Curatorial Note',
    excerpt:
      'When sculpture leaves stone and cast bronze for GPU vertex pipelines, gravity becomes an aesthetic choice rather than an engineering constraint.',
    image: '/src/assets/images/about_pavilion_architecture_1795904025029.jpg',
    imageCaption: 'Fig. 1 — Perspective study of the KROMA South Colonnade and Infinite Corridor threshold.',
    pullQuote:
      'Darkness inside a digital museum is never empty; it is the calibrated acoustic and optical frame that lets faint light hold weight.',
    paragraphs: [
      'Traditional museums negotiate gravity at every threshold: reinforced floors for cast iron, humidity controls for stretched linen, and vitrines to guard fragile glass. Inside KROMA, those physical constraints dissolve, yet our curatorial discipline remains rooted in architectural scale.',
      'Across our six inaugural rooms, visitors encounter materials that behave with uncanny physical fidelity—brushed titanium, liquid mercury, dichroic glass—while obeying mathematical rules impossible in terrestrial workshops. A forty-eight-part polyhedral array can realign along golden-ratio strata in less than a second; a curved canvas can continuously fold its own pigments without ever drying.',
      'Crucially, KROMA rejects the spectacle of sensory overload. Rather than bathing every surface in neon glare, our architectural shell relies on deep obsidian slate, warm bone typography, and restrained light apertures. By preserving negative space, each sculptural installation earns quiet authority.',
    ],
  },
  {
    slug: 'liquid-metallurgy-in-glsl',
    volume: 'Monograph 03 · Technical Study',
    title: 'Notes on Liquid Metallurgy in GLSL',
    subtitle: 'Designing reactive ferrofluid surfaces without exhausting mobile GPUs',
    author: 'Elena Vance-Kerr & KROMA Engineering',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    category: 'Shader Craft',
    excerpt:
      'Replacing heavy screen-space raymarching with analytical Fresnel normals and vertex-stage simplex fields keeps liquid metal fluid at sixty frames per second.',
    image: '/src/assets/images/journal_liquid_metallurgy_1795904024277.jpg',
    imageCaption: 'Fig. 2 — Surface-tension crest study for Liquid Identity inside Gallery 02.',
    pullQuote:
      'Elegance in real-time art is measured as much in frame pacing and thermal restraint as in visual complexity.',
    paragraphs: [
      'Many WebGL liquid-metal experiments lean on multi-pass raymarching or expensive dynamic cubemaps on every frame. While striking on flagship workstations, those techniques quickly throttle laptops and mobile devices, turning contemplative art into stutter.',
      'For Liquid Identity, we sculpted surface tension in the vertex shader using layered 3D Simplex harmonics combined with pointer-projected attraction falloff. Rather than computing brute-force finite differences across dozens of samples, analytical gradient approximations reconstruct crisp normals for Fresnel specular highlights.',
      'Paired with a prefiltered RoomEnvironment studio reflection map, the surface reads unmistakably as heavy liquid mercury while running comfortably across desktop, tablet, and smartphone viewports.',
    ],
  },
  {
    slug: 'optics-of-interference',
    volume: 'Monograph 02 · Exhibition Dossier',
    title: 'The Optics of Thin-Film Interference',
    subtitle: 'Why angle-dependent color changes how visitors move around virtual objects',
    author: 'Nadia Al-Mansoor',
    publishedDate: 'September 2026',
    readTime: '4 min read',
    category: 'Exhibition Dossier',
    excerpt:
      'In The Chromatic Chamber, hue is never static paint—it is a dialogue between surface normal, camera vector, and mathematical phase.',
    image: '/src/assets/images/journal_chromatic_optics_1795904025517.jpg',
    imageCaption: 'Fig. 3 — Dichroic refraction study for Chromatic Bloom in Gallery 03.',
    pullQuote:
      'When color depends on where you stand, looking becomes an active physical gesture.',
    paragraphs: [
      'Soap bubbles, dragonfly wings, and oil-sheen glass owe their luminosity not to pigment absorption, but to wave interference across microscopic transparent layers. As the viewer’s eye moves, wavelengths reinforce or cancel one another.',
      'Inside The Chromatic Chamber, Chromatic Bloom embeds this physical principle directly into its custom fragment shader. Subtle orbital camera drift or manual inspection sweeps muted violet into electric cobalt and warm silver.',
      'Combined with Clara Osei’s Living Canvas on the adjacent wall, the room invites unhurried lateral movement—rewarding curiosity rather than passive consumption.',
    ],
  },
];

export function getJournalBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL_ENTRIES.find((j) => j.slug === slug);
}
