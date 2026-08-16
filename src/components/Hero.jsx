import { useEffect, useRef, useState } from "react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2400&q=80";

export default function Hero() {
  const [offset, setOffset] = useState(0);
  const frame = useRef(null);

  /* Subtle parallax on the backdrop, disabled for reduced motion. */
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return undefined;

    const onScroll = () => {
      if (frame.current !== null) return;
      frame.current = window.requestAnimationFrame(() => {
        setOffset(Math.min(window.scrollY, window.innerHeight));
        frame.current = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section
      aria-label="Welcome to SOLARA"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-forest text-ivory"
    >
      {/* Cinematic backdrop — slow zoom on load, gentle parallax on scroll */}
      <div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset * 0.18}px, 0)` }}
      >
        <img
          src={HERO_IMAGE}
          alt="A private SOLARA villa pavilion at dusk, its infinity pool meeting the ocean beyond"
          className="h-full w-full animate-hero-zoom object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/72 via-forest/25 to-forest/82" />
      </div>

      {/* Copy */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-28 pt-32 text-center sm:px-8 sm:pb-32">
        <p
          className="animate-fade-up text-[10px] font-medium uppercase tracking-[0.3em] text-gold sm:text-[11px] sm:tracking-[0.42em]"
          style={{ animationDelay: "0.15s" }}
        >
          Solara · Private Island Sanctuary
        </p>

        <h1
          className="mt-7 animate-fade-up font-serif text-5xl font-light leading-[1.06] sm:text-6xl md:text-7xl lg:text-[86px]"
          style={{ animationDelay: "0.3s" }}
        >
          Leave ordinary behind.
        </h1>

        <p
          className="mx-auto mt-7 max-w-xl animate-fade-up text-base font-light leading-relaxed text-ivory/85 sm:text-lg"
          style={{ animationDelay: "0.5s" }}
        >
          An intimate island sanctuary where extraordinary stays become
          unforgettable memories.
        </p>

        <div
          className="mt-11 flex animate-fade-up flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:gap-4"
          style={{ animationDelay: "0.65s" }}
        >
          <a
            href="#villas"
            className="inline-flex w-full items-center justify-center bg-ivory px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-forest transition-colors duration-300 hover:bg-gold hover:text-ink sm:w-auto"
          >
            Explore SOLARA
          </a>
          <a
            href="#reserve"
            className="inline-flex w-full items-center justify-center border border-ivory/45 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 sm:w-auto"
          >
            Reserve your stay
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 animate-fade-up"
        style={{ animationDelay: "1s" }}
      >
        <a
          href="#villas"
          aria-label="Scroll down to discover SOLARA"
          className="flex flex-col items-center gap-3 text-ivory/70 transition-colors duration-300 hover:text-ivory"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.4em]">
            Scroll
          </span>
          <span className="block h-12 w-px overflow-hidden bg-ivory/25">
            <span className="block h-full w-full animate-scroll-line bg-gold" />
          </span>
        </a>
      </div>
    </section>
  );
}
