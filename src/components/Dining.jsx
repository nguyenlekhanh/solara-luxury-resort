import { useEffect, useRef, useState } from "react";

const MENU = [
  {
    course: "To begin",
    items: [
      {
        name: "Yellowfin tuna, green mango, coconut",
        detail: "Drawn from the morning catch",
      },
      {
        name: "Charred octopus, island citrus, sea salt",
        detail: "Grilled over coconut husk",
      },
    ],
  },
  {
    course: "From the garden",
    items: [
      {
        name: "Heirloom tomato, basil oil, smoked sea salt",
        detail: "Picked at first light",
      },
      {
        name: "Roasted breadfruit, wild mushroom, aged parmesan",
        detail: "From the estate garden",
      },
    ],
  },
  {
    course: "From the sea",
    items: [
      {
        name: "Line-caught snapper, lemongrass, lime leaf",
        detail: "The island's signature",
      },
      {
        name: "Butter-poached lobster, vanilla, sea herbs",
        detail: "Dived this morning",
      },
    ],
  },
  {
    course: "To finish",
    items: [
      {
        name: "Dark chocolate, coconut, tonka",
        detail: "A quiet indulgence",
      },
      {
        name: "Passion fruit, vanilla, island honey",
        detail: "Light, bright, golden",
      },
    ],
  },
];

const VENUES = [
  {
    id: "chefs-table",
    name: "Chef's Table",
    description:
      "Eight seats at the heart of the kitchen, where the evening unfolds course by course.",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1600&q=80",
    alt: "A chef carefully plating a dish at the pass of the SOLARA kitchen",
    width: "lg:col-span-7",
    aspect: "aspect-[16/10]",
    offset: "",
  },
  {
    id: "oceanfront-dining",
    name: "Oceanfront Dining",
    description:
      "Tables set on the sand, a few steps from the water, lit only by lanterns.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80",
    alt: "An elegant table set on the beach at dusk, lanterns glowing softly",
    width: "lg:col-span-5",
    aspect: "aspect-[16/10]",
    offset: "lg:mt-16",
  },
  {
    id: "private-dinner",
    name: "Private Dinner",
    description:
      "A table for two, anywhere on the island — a cliff edge, a sandbank, your own terrace.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1600&q=80",
    alt: "A beautifully plated dish prepared for an intimate private dinner",
    width: "lg:col-span-5",
    aspect: "aspect-[4/5]",
    offset: "",
  },
  {
    id: "cocktail-lounge",
    name: "Cocktail Lounge",
    description:
      "Slow evenings, rare spirits, and the sound of the sea just beyond the veranda.",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1600&q=80",
    alt: "A crafted cocktail resting on a dark bar in warm evening light",
    width: "lg:col-span-3",
    aspect: "aspect-[4/5]",
    offset: "lg:mt-12",
  },
  {
    id: "wine-cellar",
    name: "Wine Cellar",
    description:
      "A quiet collection of old vintages, kept cool beneath the island stone.",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
    alt: "Rows of wine bottles resting in a dim stone cellar",
    width: "lg:col-span-4",
    aspect: "aspect-[4/5]",
    offset: "lg:mt-24",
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

export default function Dining() {
  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="bg-ivory text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Section header */}
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Dining
          </p>
          <h2
            id="dining-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            From the island, to your table.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-ink/75">
            Everything we serve begins on the island — in the garden, on the
            reef, in the hands of our fishermen and foragers. The kitchen
            simply listens, and follows.
          </p>
        </Reveal>

        {/* Cinematic food image */}
        <Reveal delay={150} className="mt-16 sm:mt-20 lg:mt-24">
          <div className="group overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-sand/40 sm:aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=2400&q=80"
                alt="A seasonal dish from SOLARA Restaurant, composed with garden herbs and island citrus"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
          <p className="mt-5 font-serif text-base font-light italic text-ink/60">
            Tonight's opening course, composed at dusk.
          </p>
        </Reveal>

        {/* Restaurant feature + menu preview */}
        <div className="mt-20 grid grid-cols-1 gap-14 sm:mt-28 lg:grid-cols-12 lg:gap-0">
          <Reveal className="flex flex-col justify-center lg:col-span-6 lg:pr-16">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
              SOLARA Restaurant
            </p>
            <h3 className="mt-5 font-serif text-3xl font-light leading-[1.15] text-ink sm:text-4xl">
              Seasonal cuisine shaped by the sea, the garden and the rhythm of
              the island.
            </h3>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ink/70">
              The menu changes with the tide and the season. What never
              changes is the intention: a few perfect ingredients, treated
              with restraint, served slowly.
            </p>
            <dl className="mt-9 grid grid-cols-1 gap-6 border-t border-ink/10 pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.28em] text-ink/50">
                  Setting
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  Open-air pavilion
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.28em] text-ink/50">
                  Hours
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  Sunset to late
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.28em] text-ink/50">
                  Dress
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  Island elegant
                </dd>
              </div>
            </dl>
            <a
              href="#reserve"
              className="group/cta mt-10 inline-flex w-fit items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ink"
            >
              <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-100 after:bg-gold after:transition-transform after:duration-500 group-hover/cta:after:origin-left group-hover/cta:after:scale-x-0">
                Discover dining
              </span>
              <span
                aria-hidden="true"
                className="text-gold transition-transform duration-500 group-hover/cta:translate-x-1.5"
              >
                &rarr;
              </span>
            </a>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-6">
            <div className="bg-forest p-8 text-ivory sm:p-12">
              <div className="flex items-baseline justify-between gap-4 border-b border-ivory/15 pb-6">
                <h4 className="font-serif text-2xl font-light text-ivory">
                  This season's menu
                </h4>
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                  A taste
                </span>
              </div>
              <div className="mt-8 space-y-9">
                {MENU.map((course) => (
                  <div key={course.course}>
                    <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                      {course.course}
                    </p>
                    <ul className="mt-4 space-y-4">
                      {course.items.map((item) => (
                        <li key={item.name}>
                          <p className="font-serif text-lg font-light leading-snug text-ivory">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs font-light text-ivory/50">
                            {item.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-10 border-t border-ivory/15 pt-6 text-xs font-light italic text-ivory/50">
                The full menu is written each morning, and shared at dusk.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Dining venues */}
        <div className="mt-24 sm:mt-32 lg:mt-40">
          <Reveal>
            <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Five ways to dine
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
            {VENUES.map((venue, index) => (
              <Reveal
                key={venue.id}
                delay={index * 100}
                className={`${venue.width} ${venue.offset}`}
              >
                <article id={venue.id} className="group">
                  <div
                    className={`overflow-hidden bg-sand/40 ${venue.aspect}`}
                  >
                    <img
                      src={venue.image}
                      alt={venue.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-4">
                    <h4 className="font-serif text-xl font-light text-ink transition-colors duration-500 group-hover:text-gold sm:text-2xl">
                      {venue.name}
                    </h4>
                    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-ink/55">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2 max-w-sm text-sm font-light leading-relaxed text-ink/60">
                    {venue.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Closing band — reserve a table */}
      <div className="bg-forest text-ivory">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h3 className="font-serif text-3xl font-light leading-[1.15] text-ivory sm:text-4xl">
                Your table is waiting.
              </h3>
              <p className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-ivory/70">
                Every evening begins at dusk. Tell us where you would like to
                dine — the pavilion, the sand, or somewhere only you will know
                — and we will compose the rest.
              </p>
              <a
                href="#reserve"
                className="group/cta mt-9 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory"
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-100 after:bg-gold after:transition-transform after:duration-500 group-hover/cta:after:origin-left group-hover/cta:after:scale-x-0">
                  Reserve your table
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
                    Evenings
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Sunset to late
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Dress
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Island elegant
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Cellar
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Tastings by appointment
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                    Private dining
                  </dt>
                  <dd className="mt-2 font-serif text-xl font-light text-ivory">
                    Arranged with your butler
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
