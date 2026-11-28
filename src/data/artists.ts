import type { Artist } from '../types/museum';

export const ARTISTS: Artist[] = [
  {
    slug: 'sora-takahashi',
    name: 'Sora Takahashi',
    nationality: 'Japanese',
    birthYear: 'b. 1989, Kyoto',
    discipline: 'Spatial Light & Parametric Sculpture',
    shortBio:
      'Architect and computational sculptor investigating how minimal linework and hyperbolic topology define monumental darkness.',
    biography:
      'Trained in structural architecture in Tokyo before pivoting to real-time graphics, Sora Takahashi constructs weightless architectural installations from mathematical knots and calibrated light planes. Their work treats empty space as an active sculptural medium.',
    statement:
      'I am less interested in filling a room than in tuning its proportions until light itself feels heavy.',
    artworkSlugs: ['infinite-form', 'light-architecture'],
    exhibitionSlugs: ['the-void', 'light-archive'],
    monogramSeed: 1,
    accentHex: '#7CC7FF',
  },
  {
    slug: 'elena-vance-kerr',
    name: 'Elena Vance-Kerr',
    nationality: 'Scottish',
    birthYear: 'b. 1991, Glasgow',
    discipline: 'Computational Metallurgy & Shader Systems',
    shortBio:
      'Creative technologist working with simulated ferrofluids, specular metals, and tactile surface-tension shaders.',
    biography:
      'Elena Vance-Kerr bridges physical metallurgy and GPU fluid mechanics. Working primarily with custom GLSL displacement and studio environment reflections, she crafts liquid-metal forms that preserve the quiet authority of cast bronze while reacting instantaneously to human presence.',
    statement:
      'Reflection is the oldest interactive technology—it turns every observer into part of the sculpture.',
    artworkSlugs: ['liquid-identity'],
    exhibitionSlugs: ['liquid-gallery'],
    monogramSeed: 2,
    accentHex: '#C8D3E6',
  },
  {
    slug: 'nadia-al-mansoor',
    name: 'Nadia Al-Mansoor',
    nationality: 'Jordanian',
    birthYear: 'b. 1993, Amman',
    discipline: 'Dichroic Optics & Interference Geometry',
    shortBio:
      'Optical researcher and digital artist exploring thin-film interference, refraction caustics, and translucent geometry.',
    biography:
      'Drawing from physical optics laboratories and contemporary glassmaking, Nadia Al-Mansoor builds virtual sculptures whose color is never fixed. Instead, chromatic resonance shifts dynamically with viewing angle, proximity, and harmonic expansion.',
    statement:
      'When color emerges from geometry and light angles rather than paint, a sculpture becomes an instrument.',
    artworkSlugs: ['chromatic-bloom'],
    exhibitionSlugs: ['chromatic-chamber'],
    monogramSeed: 3,
    accentHex: '#A68BFF',
  },
  {
    slug: 'marek-lindholm',
    name: 'Marek Lindholm',
    nationality: 'Finnish',
    birthYear: 'b. 1987, Helsinki',
    discipline: 'Particle Choreography & Instanced Architecture',
    shortBio:
      'Systems artist composing large-scale particle attractors and instanced brutalist geometries.',
    biography:
      'Marek Lindholm works at the intersection of astrophysics visualization and minimalist sculpture. His installations pair thousands of simulated trajectories with austere monolithic arrays, contrasting mathematical order against entropic drift.',
    statement:
      'A thousand points governed by a single clean equation can carry more emotion than any literal portrait.',
    artworkSlugs: ['particle-universe', 'fractured-dimension'],
    exhibitionSlugs: ['the-void', 'infinite-corridor'],
    monogramSeed: 4,
    accentHex: '#6E92FF',
  },
  {
    slug: 'kaito-mercer',
    name: 'Kaito Mercer',
    nationality: 'Canadian',
    birthYear: 'b. 1994, Vancouver',
    discipline: 'Algorithmic Morphogenesis',
    shortBio:
      'Generative artist cultivating slow-breathing organic membranes and coupled harmonic ecosystems.',
    biography:
      'Fascinated by botanical growth patterns and marine bioluminescence, Kaito Mercer authors procedural structures that evolve over slow, meditative cycles. His digital specimens avoid literal mimicry in favor of pure rhythmic vitality.',
    statement:
      'Digital environments rarely allow us to breathe slowly. My sculptures exist to restore unhurried tempo.',
    artworkSlugs: ['organic-pulse'],
    exhibitionSlugs: ['organic-garden'],
    monogramSeed: 5,
    accentHex: '#5CE0B8',
  },
  {
    slug: 'clara-osei',
    name: 'Clara Osei',
    nationality: 'British-Ghanaian',
    birthYear: 'b. 1990, London',
    discipline: 'Procedural Painting & Domain-Warped Fields',
    shortBio:
      'Visual artist and shader programmer creating living pigment canvases driven by fluid domain distortion.',
    biography:
      'Originally trained in large-format oil painting, Clara Osei migrated to GLSL fragment shaders to liberate pigment from static drying times. Her curved architectural screens transform noise mathematics into tactile, responsive color fields.',
    statement:
      'A shader is simply a brush that never stops moving once you lift your hand.',
    artworkSlugs: ['living-canvas'],
    exhibitionSlugs: ['chromatic-chamber'],
    monogramSeed: 6,
    accentHex: '#F4F1EA',
  },
];

export function getArtistBySlug(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}
