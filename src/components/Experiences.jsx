import { useCallback, useEffect, useRef, useState } from "react";

const EXPERIENCES = [
  {
    id: "private-island-sailing",
    number: "01",
    name: "Private Island Sailing",
    tagline: "Set sail beyond the horizon aboard your private yacht.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80",
    alt: "A private sailing yacht cutting through deep blue open water beyond the island",
    width: "w-[78vw] sm:w-[420px] lg:w-[520px]",
    aspect: "aspect-[3/4]",
    offset: "",
  },
  {
    id: "sunset-dining",
    number: "02",
    name: "Sunset Dining",
    tagline: "A table for two, suspended between sea and sky.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    alt: "An intimate candlelit table set for two as the evening light turns gold",
    width: "w-[78vw] sm:w-[380px] lg:w-[440px]",
    aspect: "aspect-[3/4]",
    offset: "lg:mt-16",
  },
  {
    id: "island-discovery",
    number: "03",
    name: "Island Discovery",
    tagline: "Explore hidden beaches, coral gardens and untouched coves.",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
    alt: "A secluded tropical cove with still turquoise water and untouched white sand",
    width: "w-[85vw] sm:w-[480px] lg:w-[600px]",
    aspect: "aspect-[4/5]",
    offset: "",
  },
  {
    id: "moonlight-cinema",
    number: "04",
    name: "Moonlight Cinema",
    tagline: "Watch timeless films beneath a sky full of stars.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
    alt: "A cinema screen glowing softly in the dark beneath a night sky",
    width: "w-[78vw] sm:w-[380px] lg:w-[460px]",
    aspect: "aspect-[3/4]",
    offset: "lg:mt-20",
  },
  {
    id: "private-yacht-escape",
    number: "05",
    name: "Private Yacht Escape",
    tagline: "Your own route. Your own rhythm.",
    image:
      "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1600&q=80",
    alt: "A luxury yacht anchored in calm water at golden hour",
    width: "w-[85vw] sm:w-[460px] lg:w-[560px]",
    aspect: "aspect-[4/5]",
    offset: "lg:mt-8",
  },
];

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

function ExperiencePanel({ experience }) {
  return (
    <article
      id={experience.id}
      className={`group relative shrink-0 snap-start overflow-hidden ${experience.width} ${experience.offset}`}
    >
      <div className={`relative ${experience.aspect} overflow-hidden bg-ink/40`}>
        <img
          src={experience.image}
          alt={experience.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
        />
        {/* Bottom gradient for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent"
        />
        {/* Caption */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            {experience.number}
          </p>
          <h3 className="mt-3 font-serif text-2xl font-light leading-tight text-ivory sm:text-3xl">
            {experience.name}
          </h3>
          <p className="mt-3 max-w-sm font-serif text-base font-light italic leading-snug text-ivory/80 transition-all duration-700 ease-out sm:text-lg lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            {experience.tagline}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Experiences() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max > 0 ? track.scrollLeft / max : 0;
    setProgress(Math.min(1, Math.max(0, ratio)));
    setCurrent(Math.round(ratio * (EXPERIENCES.length - 1)));
  }, []);

  useEffect(() => {
    updateScrollState();
    const track = trackRef.current;
    if (!track) return undefined;
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByPanel = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const panel = track.querySelector("article");
    const step = panel ? panel.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-forest text-ivory"
    >
      <div className="w-full py-24 sm:py-32 lg:py-40">
        {/* Section header */}
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-3xl">
            <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              The Experiences
            </p>
            <h2
              id="experiences-heading"
              className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ivory sm:text-5xl lg:text-6xl"
            >
              Days worth remembering.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-ivory/70">
              Every day on the island is an invitation. Sail, dine, explore,
              watch, drift — each experience composed around you, and no two
              ever the same.
            </p>
          </Reveal>
        </div>

        {/* Filmstrip */}
        <Reveal delay={150} className="mt-16 sm:mt-20 lg:mt-24">
          <div className="relative">
            {/* Edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-forest to-transparent sm:w-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-forest to-transparent sm:w-12"
            />

            <div
              ref={trackRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:gap-8 sm:px-8 lg:px-12"
            >
              {EXPERIENCES.map((experience) => (
                <ExperiencePanel key={experience.id} experience={experience} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Controls */}
        <div className="mx-auto mt-10 w-full max-w-[1440px] px-5 sm:mt-12 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-6">
            <p
              className="font-serif text-lg font-light text-ivory/70 tabular-nums"
              aria-live="polite"
            >
              <span className="text-ivory">{EXPERIENCES[current].number}</span>
              <span className="mx-2 text-ivory/40">/</span>
              <span>{EXPERIENCES[EXPERIENCES.length - 1].number}</span>
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByPanel(-1)}
                aria-label="Previous experience"
                className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <span aria-hidden="true">&larr;</span>
              </button>
              <button
                type="button"
                onClick={() => scrollByPanel(1)}
                aria-label="Next experience"
                className="flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div aria-hidden="true" className="mt-6 h-px w-full bg-ivory/15">
            <div
              className="h-px bg-gold transition-[width] duration-300 ease-out"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
