import type { Artwork } from '../types/museum';

export const ARTWORKS: Artwork[] = [
  {
    slug: 'liquid-identity',
    number: '01',
    accessionNumber: 'KRM.2026.01.01',
    title: 'Liquid Identity',
    artistSlug: 'elena-vance-kerr',
    artistName: 'Elena Vance-Kerr',
    year: '2026',
    medium: 'Custom GLSL Ferrofluid Shader, PBR Titanium Plinth, Real-Time Pointer Field',
    dimensions: '240 × 240 × 280 cm (spatial scale)',
    exhibitionSlug: 'liquid-gallery',
    exhibitionTitle: 'The Liquid Gallery',
    shortSummary: 'Suspended liquid-mercury sculpture responding dynamically to proximity and magnetic surge.',
    description:
      'Liquid Identity examines how reflective digital matter absorbs and distorts its surroundings. Driven by multi-octave simplex displacement and Fresnel environment mapping, the sculpture oscillates between mirror-calm equilibrium and turbulent ferrofluid ridges.',
    curatorialNote:
      'Hovering above a monolithic basalt plinth, the piece invites visitors to test the boundary between solid form and fluid state. Each interaction sends a localized harmonic shockwave through its metallic skin.',
    technicalNote:
      'High-subdivision icosahedral topology displaced in the vertex stage via 3D Simplex noise and pointer-projected attraction vectors, shaded with analytical Fresnel reflection.',
    interactionHint: 'Move pointer to bend surface ripples; click or trigger Pulse to induce a ferrofluid surge.',
    interactionLabel: 'Trigger Surge',
    altDescription:
      'An undulating liquid-chrome sculptural core suspended above a dark circular basalt pedestal with orbiting silver droplets.',
    accentHex: '#C8D3E6',
    positionInRoom: [0, 1.9, 0],
    focusCamera: { position: [0, 2.3, 5.2], target: [0, 1.8, 0], fov: 42 },
  },
  {
    slug: 'chromatic-bloom',
    number: '02',
    accessionNumber: 'KRM.2026.02.04',
    title: 'Chromatic Bloom',
    artistSlug: 'nadia-al-mansoor',
    artistName: 'Nadia Al-Mansoor',
    year: '2026',
    medium: 'Iridescent Thin-Film GLSL Shader, Refractive Outer Fins, Micro-Particle Halo',
    dimensions: '210 × 210 × 210 cm (spatial scale)',
    exhibitionSlug: 'chromatic-chamber',
    exhibitionTitle: 'The Chromatic Chamber',
    shortSummary: 'Twisted dichroic torus-knot petals radiating angle-dependent spectral interference.',
    description:
      'Chromatic Bloom translates physical thin-film optics into sculptural form. Interlocking ribbons weave around a luminous core, shifting smoothly across muted violet, electric cobalt, and pale gold as viewing angles change.',
    curatorialNote:
      'Positioned on the left focal axis of The Chromatic Chamber, the work responds to interaction by unfurling its layered optical fins and accelerating its spectral phase.',
    technicalNote:
      'Composite multi-part assembly combining twisted TubeGeometry petals, MeshPhysicalMaterial outer fins, and a cosine-palette thin-film interference fragment shader.',
    interactionHint: 'Move pointer across the sculpture to shift interference angle; click to expand the bloom.',
    interactionLabel: 'Expand Bloom',
    altDescription:
      'A floating multi-layered sculptural knot with translucent violet and electric-blue iridescent petals surrounded by fine glowing motes.',
    accentHex: '#A68BFF',
    positionInRoom: [-2.7, 1.85, 0.4],
    focusCamera: { position: [-2.2, 2.2, 5.3], target: [-2.7, 1.8, 0.4], fov: 42 },
  },
  {
    slug: 'particle-universe',
    number: '03',
    accessionNumber: 'KRM.2026.01.07',
    title: 'Particle Universe',
    artistSlug: 'marek-lindholm',
    artistName: 'Marek Lindholm',
    year: '2025',
    medium: 'GPU Points System (Up to 3,500 Particles), Curl-Flow Field, Interactive Force Node',
    dimensions: '480 × 320 × 480 cm (spatial volume)',
    exhibitionSlug: 'the-void',
    exhibitionTitle: 'The Void',
    shortSummary: 'Thousands of weightless luminous particles cycling between attraction, repulsion, and orbital vortex.',
    description:
      'Particle Universe treats computation as celestial choreography. Thousands of independent points trace curved trajectories through an invisible vector field, coalescing into dense toroidal rings before dispersing into atmospheric dust.',
    curatorialNote:
      'Installed in the deeper alcove of The Void, the installation asks visitors to act as a gravitational lens—cycling between attraction, repulsion, and vortex states.',
    technicalNote:
      'Custom vertex-animated BufferGeometry particle field with per-particle phase attributes, soft radial attenuation in the fragment stage, and quality-scaled particle density.',
    interactionHint: 'Move pointer through the cloud to deflect particles; click to cycle Attract, Repel, and Vortex.',
    interactionLabel: 'Cycle Field Mode',
    altDescription:
      'A swirling constellation of thousands of pale blue and silver light particles orbiting an unseen gravitational center.',
    accentHex: '#6E92FF',
    positionInRoom: [3.2, 2.1, -1.6],
    focusCamera: { position: [3.2, 2.3, 4.4], target: [3.2, 2.0, -1.6], fov: 45 },
  },
  {
    slug: 'fractured-dimension',
    number: '04',
    accessionNumber: 'KRM.2026.06.02',
    title: 'Fractured Dimension',
    artistSlug: 'marek-lindholm',
    artistName: 'Marek Lindholm',
    year: '2026',
    medium: 'Instanced Polyhedral Array (48 Monoliths), Brushed Titanium & Obsidian, Glass Core',
    dimensions: '320 × 320 × 320 cm (spatial array)',
    exhibitionSlug: 'infinite-corridor',
    exhibitionTitle: 'The Infinite Corridor',
    shortSummary: 'Forty-eight instanced geometric monoliths orbiting an illuminated optical core along golden-angle strata.',
    description:
      'Fractured Dimension dissects architectural volume into suspended polyhedral shards. Arranged on Fibonacci shells around a glowing sapphire core, the array alternates between chaotic dispersion and crystalline alignment.',
    curatorialNote:
      'Framed by the sixteen repeating concrete arches of The Infinite Corridor, every change in camera angle reveals fresh negative-space geometries between the floating monoliths.',
    technicalNote:
      'Single-draw-call InstancedMesh updated via pre-allocated matrix helpers with zero per-frame garbage collection, paired with a faceted inner refractive core.',
    interactionHint: 'Orbit or move pointer for parallax; click to snap the 48 monoliths into harmonic realignment.',
    interactionLabel: 'Realign Array',
    altDescription:
      'Forty-eight dark metallic polyhedral fragments suspended in concentric orbital shells around a softly illuminated blue glass core.',
    accentHex: '#E5DFD3',
    positionInRoom: [0, 2.0, -1.5],
    focusCamera: { position: [0, 2.3, 4.8], target: [0, 2.0, -1.5], fov: 42 },
  },
  {
    slug: 'organic-pulse',
    number: '05',
    accessionNumber: 'KRM.2026.04.03',
    title: 'Organic Pulse',
    artistSlug: 'kaito-mercer',
    artistName: 'Kaito Mercer',
    year: '2026',
    medium: 'Harmonic Morphogenesis Shader, Translucent Lattice Ribs, Spore Drift System',
    dimensions: '230 × 260 × 230 cm (spatial scale)',
    exhibitionSlug: 'organic-garden',
    exhibitionTitle: 'The Organic Garden',
    shortSummary: 'A living algorithmic form breathing with multi-harmonic vertex waves and bioluminescent ripples.',
    description:
      'Organic Pulse models synthetic vitality without imitating biology directly. Coupled trigonometric harmonics deform a central sculptural vessel while delicate skeletal ribs cradle its rhythmic expansion.',
    curatorialNote:
      'Anchored amidst silent slate flora in The Organic Garden, the work slows visitor cadence to a contemplative breath cycle.',
    technicalNote:
      'Custom vertex-displaced membrane shader paired with an outer cage of counter-oscillating parametric rings and instanced atmospheric spores.',
    interactionHint: 'Hover to warm the membrane luminescence; click to emit a bioluminescent pulse wave.',
    interactionLabel: 'Emit Pulse',
    altDescription:
      'A softly breathing emerald-teal sculptural organism enclosed within delicate dark slate orbital ribs.',
    accentHex: '#5CE0B8',
    positionInRoom: [0, 1.9, 0],
    focusCamera: { position: [0, 2.2, 5.2], target: [0, 1.85, 0], fov: 42 },
  },
  {
    slug: 'light-architecture',
    number: '06',
    accessionNumber: 'KRM.2026.05.01',
    title: 'Light Architecture',
    artistSlug: 'sora-takahashi',
    artistName: 'Sora Takahashi',
    year: '2026',
    medium: 'Luminous Filament Trusses, Rotating Prism Mirrors, Calibrated Phase Modulation',
    dimensions: '340 × 380 × 340 cm (spatial structure)',
    exhibitionSlug: 'light-archive',
    exhibitionTitle: 'The Light Archive',
    shortSummary: 'A cathedral-scale lattice of glowing vector planes and counter-rotating optical trusses.',
    description:
      'Light Architecture constructs weightless volume solely from edge vectors and directional light. Nested square and octahedral frames rotate in silent phase offsets, drawing ephemeral architectural drawings in mid-air.',
    curatorialNote:
      'Situated at the heart of The Light Archive, the installation demonstrates how minimal linework can command monumental architectural presence.',
    technicalNote:
      'Composite assembly of additive LineSegments trusses, emissive filament tubes, and dark obsidian mirror planes.',
    interactionHint: 'Click or press Space to shift the harmonic aperture phase of the rotating light frames.',
    interactionLabel: 'Shift Phase',
    altDescription:
      'Interlocking luminous cyan-white geometric frames and slender light tubes rotating slowly inside a dark vault.',
    accentHex: '#7CC7FF',
    positionInRoom: [0, 2.1, 0],
    focusCamera: { position: [0, 2.4, 5.8], target: [0, 2.0, 0], fov: 44 },
  },
  {
    slug: 'infinite-form',
    number: '07',
    accessionNumber: 'KRM.2026.01.02',
    title: 'Infinite Form',
    artistSlug: 'sora-takahashi',
    artistName: 'Sora Takahashi',
    year: '2026',
    medium: 'Parametric Trefoil-Möbius Extrusion, Anisotropic Brass & Obsidian Rings',
    dimensions: '260 × 260 × 260 cm (spatial scale)',
    exhibitionSlug: 'the-void',
    exhibitionTitle: 'The Void',
    shortSummary: 'A continuous hyperbolic ribbon of brushed silver and obsidian rotating through impossible proportions.',
    description:
      'Infinite Form traces a single unbroken mathematical curve folded twice through three-dimensional space. Surrounded by calibrated architectural gimbal rings, its silhouette mutates continuously depending on the viewer’s vantage point.',
    curatorialNote:
      'Sharing The Void with Particle Universe, Infinite Form serves as the anchor monument of the museum—also welcoming visitors in the Entrance Atrium.',
    technicalNote:
      'Custom Curve-generated TubeGeometry with anisotropic metallic PBR finish and counter-weighted dark obsidian orbital rings.',
    interactionHint: 'Move pointer to tilt the sculptural axis; click to invert orbital rotation.',
    interactionLabel: 'Invert Orbit',
    altDescription:
      'A continuous silver-metallic sculptural knot suspended inside two thin dark concentric gimbal rings.',
    accentHex: '#F4F1EA',
    positionInRoom: [-2.6, 2.0, 0.5],
    focusCamera: { position: [-2.2, 2.2, 5.4], target: [-2.6, 1.9, 0.5], fov: 42 },
  },
  {
    slug: 'living-canvas',
    number: '08',
    accessionNumber: 'KRM.2026.03.05',
    title: 'Living Canvas',
    artistSlug: 'clara-osei',
    artistName: 'Clara Osei',
    year: '2026',
    medium: 'Domain-Warped Flow Field GLSL Shader, Curved Architectural Monolith, Tactile Prism Nodes',
    dimensions: '300 × 210 × 45 cm (curved plane)',
    exhibitionSlug: 'chromatic-chamber',
    exhibitionTitle: 'The Chromatic Chamber',
    shortSummary: 'A curved sculptural screen whose procedural flow-field pigments mutate continuously under touch.',
    description:
      'Living Canvas reimagines painting as an active thermal and computational field. Domain-warped noise layers drift across a gently curved architectural plane, folding and brightening wherever the visitor’s pointer passes.',
    curatorialNote:
      'Paired with Chromatic Bloom in The Chromatic Chamber, Living Canvas allows visitors to step through four distinct pigment regimes.',
    technicalNote:
      'Curved high-segment plane driven by iterative 2D fractional Brownian motion (fBm) domain warping with interactive pointer ripple uniforms.',
    interactionHint: 'Sweep pointer over the canvas to stir the pigment field; click to cycle pigment regimes.',
    interactionLabel: 'Switch Pigment',
    altDescription:
      'A tall curved sculptural display radiating flowing cobalt, violet, and warm alabaster painterly currents.',
    accentHex: '#6E92FF',
    positionInRoom: [2.8, 1.9, -0.5],
    focusCamera: { position: [2.4, 2.0, 4.4], target: [2.8, 1.9, -0.5], fov: 42 },
  },
];

export function getArtworkBySlug(slug: string): Artwork | undefined {
  return ARTWORKS.find((a) => a.slug === slug);
}

export function getArtworksByExhibition(exhibitionSlug: string): Artwork[] {
  return ARTWORKS.filter((a) => a.exhibitionSlug === exhibitionSlug);
}
