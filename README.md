# KROMA — Interactive Digital Art Museum

KROMA is an interactive digital art museum built with React, TypeScript, Vite, Three.js, React Three Fiber, GSAP, and custom GLSL shaders. Visitors explore six architectural 3D exhibition rooms, interact with eight reactive sculptural installations, and read accompanying curatorial monographs and accession records.

## Architecture Overview

- **6 Lazy-Loaded 3D Exhibition Rooms** (`src/scenes/*`):
  1. **The Void** (`VoidGallery.tsx`) — *Infinite Form* & *Particle Universe*
  2. **The Liquid Gallery** (`LiquidGallery.tsx`) — *Liquid Identity*
  3. **The Chromatic Chamber** (`ChromaticChamber.tsx`) — *Chromatic Bloom* & *Living Canvas*
  4. **The Organic Garden** (`OrganicGarden.tsx`) — *Organic Pulse*
  5. **The Light Archive** (`LightArchive.tsx`) — *Light Architecture*
  6. **The Infinite Corridor** (`InfiniteCorridor.tsx`) — *Fractured Dimension*
- **8 Interactive GLSL & Procedural Installations** (`src/artworks/*`): Each sculpture is built from multi-part procedural geometries and custom shaders (`src/shaders/*`) with pointer reactivity, click state transitions, and keyboard triggers.
- **Resilient Rendering & Accessibility**:
  - Automatic WebGL capability and software-renderer detection (`src/config/performance.ts`).
  - `webglcontextlost` / `webglcontextrestored` recovery and static architectural fallback (`MuseumCanvasShell.tsx`).
  - Three selectable quality tiers (`High`, `Balanced`, `Performance`).
  - Full keyboard shortcuts (`1–6` wings, `ArrowLeft`/`ArrowRight` works, `Space` interact, `I` details, `H` hide controls, `M` sound, `F` fullscreen).
  - Optional procedural Web Audio API soundscape (`src/utils/audioEngine.ts`) initiated strictly on user action.
- **Complete Editorial Website**: Home atrium, Exhibitions directory & dossiers, Artists directory & profiles, Artwork accession pages with isolated 3D inspector, Journal monographs, About, Visit & Accessibility guide, and Contact page.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Verification

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

KROMA builds to a self-contained static bundle in `dist/` with no mandatory backend dependencies.

### Netlify
- Configuration is provided in `netlify.toml` (build command `npm run build`, publish directory `dist`, SPA `/* -> /index.html` rewrite).
- Connect the repository to Netlify or run `netlify deploy --prod`.

### Vercel
- Configuration is provided in `vercel.json` (Vite framework preset and SPA fallback rewrite).
- Import the repository in Vercel or run `vercel --prod`.

### Firebase Hosting (Optional)
- Configure `hosting.public` to `"dist"` with a rewrite rule from `"**"` to `"/index.html"`, then run `npm run build && firebase deploy`.
