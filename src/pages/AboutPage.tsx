import { BRAND_CONFIG } from '../config/brand';
import { MuseumLink } from '../app/router';

export function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <header className="border-b border-[#F4F1EA]/10 pb-10">
        <p className="font-mono text-xs tracking-widest text-[#6E92FF] uppercase">
          Institutional Monograph
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          A museum built inside real-time light and mathematics.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A7ADB8] sm:text-base">
          Founded as an independent digital cultural institution in {BRAND_CONFIG.foundedYear}, {BRAND_CONFIG.fullName} commissions experimental spatial sculptures, custom GLSL shader works, and procedural architectural environments accessible directly in any modern browser.
        </p>
      </header>

      <figure className="mt-10 overflow-hidden border border-[#F4F1EA]/10 bg-[#0B0D13]">
        <img
          src="/src/assets/images/about_pavilion_architecture_1795904025029.jpg"
          alt="Minimalist brutalist digital museum colonnade with warm architectural illumination"
          referrerPolicy="no-referrer"
          className="aspect-[16/9] w-full object-cover"
        />
        <figcaption className="border-t border-[#F4F1EA]/10 px-5 py-3 font-serif text-xs italic text-[#A7ADB8]">
          Fig. 1 — Architectural light and concrete proportion study for the KROMA permanent galleries.
        </figcaption>
      </figure>

      <section className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <p className="font-mono text-xs text-[#A7ADB8]">01. Curatorial Discipline</p>
          <h2 className="mt-2 font-serif text-2xl text-[#F4F1EA]">Architecture Before Spectacle</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">
            Every exhibition wing is conceived as a coherent physical volume with calibrated lighting, negative space, and acoustic stillness—allowing sculptural forms to breathe without visual clutter.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs text-[#A7ADB8]">02. Material Computation</p>
          <h2 className="mt-2 font-serif text-2xl text-[#F4F1EA]">Original Shaders &amp; Geometry</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">
            Rather than relying on heavy pre-baked video loops or static images, artworks are computed live on the visitor’s GPU using Three.js, React Three Fiber, and bespoke GLSL shaders.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs text-[#A7ADB8]">03. Open Accessibility</p>
          <h2 className="mt-2 font-serif text-2xl text-[#F4F1EA]">Universal Navigation</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7ADB8]">
            Every installation includes keyboard shortcuts, screen-reader architectural descriptions, adaptive quality profiles, and editorial fallbacks when hardware acceleration is unavailable.
          </p>
        </div>
      </section>

      <section className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#F4F1EA]/10 pt-10">
        <div>
          <h2 className="font-serif text-2xl text-[#F4F1EA]">Explore the Inaugural Wing Sequence</h2>
          <p className="mt-1 text-sm text-[#A7ADB8]">
            Step directly into The Void or consult our visitor guide.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <MuseumLink
            to="/museum"
            className="bg-[#F4F1EA] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#07080B] uppercase hover:bg-[#6E92FF]"
          >
            Enter Museum
          </MuseumLink>
          <MuseumLink
            to="/visit"
            className="border border-[#F4F1EA]/25 px-5 py-2.5 text-xs font-medium tracking-wider text-[#F4F1EA] uppercase hover:border-[#6E92FF]"
          >
            Visitor Information
          </MuseumLink>
        </div>
      </section>
    </main>
  );
}
