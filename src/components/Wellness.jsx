import { useEffect, useRef, useState } from "react";

const TREATMENTS = [
  {
    id: "private-spa-treatments",
    number: "01",
    name: "Private Spa Treatments",
    description:
      "Rituals of touch and warmth, composed for you alone in a garden pavilion.",
  },
  {
    id: "ocean-meditation",
    number: "02",
    name: "Ocean Meditation",
    description:
      "Guided stillness at the water's edge, where the tide sets the rhythm of breath.",
  },
  {
    id: "sunrise-yoga",
    number: "03",
    name: "Sunrise Yoga",
    description:
      "Slow movement as the island wakes, practiced on a deck above the lagoon.",
  },
  {
    id: "cold-plunge",
    number: "04",
    name: "Cold Plunge",
    description:
      "A bracing immersion drawn from the deep ocean, followed by warmth and quiet.",
  },
  {
    id: "sound-therapy",
    number: "05",
    name: "Sound Therapy",
    description:
      "Resonant bowls and gentle frequencies that carry the mind into deep rest.",
  },
  {
    id: "holistic-wellness-programs",
    number: "06",
    name: "Holistic Wellness Programs",
    description:
      "Multi-day journeys of restoration, guided by our resident practitioners.",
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

export default function Wellness() {
  return (
    <section
      id="wellness"
      aria-labelledby="wellness-heading"
      className="bg-sand text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Section header */}
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            The Sanctuary
          </p>
          <h2
            id="wellness-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            Return to yourself.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-ink/75">
            The Solara Sanctuary is a place of quiet. No schedules, no noise,
            no demands — only the slow restoration of body and mind, guided by
            the island itself.
          </p>
        </Reveal>

        {/* Wide spa image */}
        <Reveal delay={150} className="mt-16 sm:mt-20 lg:mt-24">
          <div className="group overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-ivory/60 sm:aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2400&q=80"
                alt="A serene spa treatment room with warm natural light and soft linen"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </Reveal>

        {/* Treatment menu + portrait image */}
        <div className="mt-20 grid grid-cols-1 gap-14 sm:mt-28 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-7">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
              The Treatments
            </p>
            <ul className="mt-8">
              {TREATMENTS.map((treatment) => (
                <li
                  key={treatment.id}
                  className="group/treatment border-t border-ink/10 py-6 last:border-b"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-light text-ink transition-colors duration-500 group-hover/treatment:text-gold sm:text-3xl">
                      {treatment.name}
                    </h3>
                    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ink/55">
                      {treatment.number}
                    </span>
                  </div>
                  <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-ink/60">
                    {treatment.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-4 lg:col-start-9">
            <div className="group overflow-hidden">
              <div className="aspect-[3/4] overflow-hidden bg-ivory/60">
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80"
                  alt="A guest practicing sunrise yoga on a quiet deck overlooking the ocean"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
            </div>
            <p className="mt-5 font-serif text-base font-light italic text-ink/60">
              Sunrise yoga above the lagoon, as the island wakes.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Sanctuary band */}
      <div className="bg-forest text-ivory">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h3 className="font-serif text-3xl font-light leading-[1.15] text-ivory sm:text-4xl">
                Begin your journey back to stillness.
              </h3>
              <p className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-ivory/70">
                Every stay includes a private consultation with our wellness
                team, who will compose a program around your rhythm — from a
                single treatment to a full restorative journey.
              </p>
              <a
                href="#reserve"
                className="group/cta mt-9 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory"
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-100 after:bg-gold after:transition-transform after:duration-500 group-hover/cta:after:origin-left group-hover/cta:after:scale-x-0">
                  Reserve a treatment
                </span>
                <span
                  aria-hidden="true"
                  className="text-gold transition-transform duration-500 group-hover/cta:translate-x-1.5"
                >
                  &rarr;
                </span>
              </a>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
              <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Open daily
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Dawn to dusk
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Setting
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Garden pavilions by the sea
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Philosophy
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Stillness, restored
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Practitioners
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Resident and visiting
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
