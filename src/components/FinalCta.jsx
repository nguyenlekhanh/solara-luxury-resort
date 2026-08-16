import { useEffect, useRef, useState } from "react";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2400&q=80";

/* Reveal-on-scroll, respectful of reduced motion. */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function FinalCta() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);

  /* Subtle parallax on the backdrop while the section is on screen.
     Throttled to one transform per frame, disabled for reduced motion. */
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return undefined;

    let frame = null;

    const update = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const viewport = window.innerHeight;
        if (rect.bottom < -120 || rect.top > viewport + 120) return;

        /* -1 as the section enters from below, +1 as it leaves above. */
        const progress =
          (rect.top + rect.height / 2 - viewport / 2) /
          (viewport / 2 + rect.height / 2);
        setOffset(Math.max(-1, Math.min(1, progress)) * 56);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative flex min-h-[90svh] items-center justify-center overflow-hidden bg-forest text-ivory"
    >
      {/* Cinematic backdrop — gently drifts against the scroll */}
      <div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <img
          src={CTA_IMAGE}
          alt="The sun melting into the ocean beyond the SOLARA shore, the sky turned gold"
          loading="lazy"
          className="h-full w-full scale-[1.2] object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-forest/75 via-forest/28 to-forest/88"
      />

      {/* The invitation */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-36 text-center sm:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.42em] text-gold sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            The Invitation
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2
            id="final-cta-heading"
            className="mt-8 font-serif text-5xl font-light leading-[1.06] sm:text-6xl md:text-7xl lg:text-[82px]"
          >
            Your island escape begins here.
          </h2>
        </Reveal>

        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-ivory/85 sm:text-lg">
            Tell us how you want to experience SOLARA, and our concierge will
            take care of the rest.
          </p>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="mailto:concierge@solara.example"
              className="inline-flex w-full items-center justify-center bg-ivory px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-forest transition-colors duration-300 hover:bg-gold hover:text-ink sm:w-auto"
            >
              Reserve your stay
            </a>
            <a
              href="tel:+9604001200"
              className="inline-flex w-full items-center justify-center border border-ivory/45 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory/10 sm:w-auto"
            >
              Speak with concierge
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
