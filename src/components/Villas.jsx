import { useEffect, useRef, useState } from "react";

const VILLAS = [
  {
    id: "ocean-villa",
    number: "01",
    name: "Ocean Villa",
    tagline: "Wake to an endless horizon.",
    description:
      "Suspended above the lagoon, the Ocean Villa belongs to the water. Glass walls draw the horizon into every room, and the days unfold at the pace of the tide — unhurried, weightless, entirely your own.",
    features: [
      "Private infinity pool",
      "Ocean terrace",
      "King bedroom",
      "Outdoor rain shower",
      "24-hour concierge",
    ],
    price: "$1,950",
    image:
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=2000&q=80",
    alt: "The Ocean Villa's private infinity pool and terrace overlooking a still turquoise lagoon",
  },
  {
    id: "sunset-residence",
    number: "02",
    name: "Sunset Residence",
    tagline: "Golden hours, entirely yours.",
    description:
      "Set along the island's western shore, the Sunset Residence is composed for the evening light. Interiors in warm stone and teak open onto a terrace made for long dinners, slow conversations and skies that refuse to be rushed.",
    features: [
      "Private pool",
      "Sunset terrace",
      "Two bedrooms",
      "Outdoor lounge",
      "Personal butler",
    ],
    price: "$3,400",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80",
    alt: "The Sunset Residence at golden hour, its pool terrace glowing beneath a warm evening sky",
  },
  {
    id: "solara-estate",
    number: "03",
    name: "The Solara Estate",
    tagline: "The ultimate expression of island living.",
    description:
      "The crown of the island. Four bedrooms gathered around a private stretch of beach, a full staff in quiet attendance, and no other guests in sight. The Estate is not a stay — it is an island of your own.",
    features: [
      "Four bedrooms",
      "Private beach access",
      "Infinity pool",
      "Private chef",
      "Dedicated concierge",
    ],
    price: "$8,500",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=80",
    alt: "The Solara Estate's pavilion and infinity pool set within tropical gardens at dusk",
  },
];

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

function FeatureList({ features }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2">
      {features.map((feature) => (
        <li
          key={feature}
          className="border-t border-ink/10 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink/70"
        >
          {feature}
        </li>
      ))}
    </ul>
  );
}

function PriceRow({ price, name }) {
  return (
    <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-7">
      <p className="text-ink/70">
        <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-ink/50">
          From
        </span>
        <span className="mt-1 block font-serif text-3xl font-light text-ink">
          {price}
          <span className="ml-2 font-sans text-[11px] uppercase tracking-[0.2em] text-ink/50">
            / night
          </span>
        </span>
      </p>
      <a
        href="#reserve"
        aria-label={`Discover ${name}`}
        className="group/cta inline-flex items-center gap-3 pb-1 text-[11px] font-medium uppercase tracking-[0.28em] text-ink"
      >
        <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-100 after:bg-gold after:transition-transform after:duration-500 group-hover/cta:after:origin-left group-hover/cta:after:scale-x-0">
          Discover villa
        </span>
        <span
          aria-hidden="true"
          className="text-gold transition-transform duration-500 group-hover/cta:translate-x-1.5"
        >
          &rarr;
        </span>
      </a>
    </div>
  );
}

function EditorialVilla({ villa, mirrored = false }) {
  const imageBlock = (
    <Reveal>
      <a
        href="#reserve"
        aria-label={`Discover ${villa.name}`}
        className="group block overflow-hidden"
      >
        <div className="aspect-[4/5] overflow-hidden bg-sand/40">
          <img
            src={villa.image}
            alt={villa.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
          />
        </div>
      </a>
    </Reveal>
  );

  const textBlock = (
    <Reveal
      delay={150}
      className={`flex flex-col justify-center ${
        mirrored ? "lg:pr-16" : "lg:pl-16"
      }`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
        Villa {villa.number}
      </p>
      <h3 className="mt-5 font-serif text-4xl font-light text-ink sm:text-5xl">
        {villa.name}
      </h3>
      <p className="mt-4 font-serif text-xl font-light italic text-gold sm:text-2xl">
        {villa.tagline}
      </p>
      <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ink/75">
        {villa.description}
      </p>
      <div className="mt-9">
        <FeatureList features={villa.features} />
      </div>
      <PriceRow price={villa.price} name={villa.name} />
    </Reveal>
  );

  return (
    <article
      id={villa.id}
      className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0"
    >
      <div
        className={`lg:col-span-7 ${
          mirrored ? "lg:order-2 lg:pl-12" : ""
        }`}
      >
        {imageBlock}
      </div>
      <div className={`lg:col-span-5 ${mirrored ? "lg:order-1" : ""}`}>
        {textBlock}
      </div>
    </article>
  );
}

function EstateVilla({ villa }) {
  return (
    <article id={villa.id}>
      <Reveal>
        <a
          href="#reserve"
          aria-label={`Discover ${villa.name}`}
          className="group block overflow-hidden"
        >
          <div className="aspect-[16/10] overflow-hidden bg-sand/40 sm:aspect-[21/9]">
            <img
              src={villa.image}
              alt={villa.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
            />
          </div>
        </a>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12">
        <Reveal delay={100} className="lg:col-span-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            Villa {villa.number}
          </p>
          <h3 className="mt-5 font-serif text-4xl font-light text-ink sm:text-5xl">
            {villa.name}
          </h3>
          <p className="mt-4 font-serif text-xl font-light italic text-gold sm:text-2xl">
            {villa.tagline}
          </p>
          <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ink/75">
            {villa.description}
          </p>
        </Reveal>

        <Reveal delay={200} className="lg:col-span-6 lg:col-start-7">
          <FeatureList features={villa.features} />
          <PriceRow price={villa.price} name={villa.name} />
        </Reveal>
      </div>
    </article>
  );
}

export default function Villas() {
  const [ocean, sunset, estate] = VILLAS;

  return (
    <section
      id="villas"
      aria-labelledby="villas-heading"
      className="bg-ivory text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Section header */}
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            The Villas
          </p>
          <h2
            id="villas-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            Stay somewhere extraordinary.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-ink/75">
            Three ways to live on the island — each one a study in privacy,
            light and space. Choose the water, choose the light, or choose it
            all.
          </p>
        </Reveal>

        {/* Villa 01 — image left, text right */}
        <div className="mt-20 sm:mt-28">
          <EditorialVilla villa={ocean} />
        </div>

        {/* Villa 02 — mirrored, offset downward for asymmetry */}
        <div className="mt-24 sm:mt-32 lg:mt-40 lg:pl-24">
          <EditorialVilla villa={sunset} mirrored />
        </div>

        {/* Villa 03 — full-width cinematic spread */}
        <div className="mt-24 sm:mt-32 lg:mt-44">
          <EstateVilla villa={estate} />
        </div>
      </div>
    </section>
  );
}

