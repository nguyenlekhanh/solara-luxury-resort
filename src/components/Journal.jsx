import { useEffect, useRef, useState } from "react";

const FEATURE = {
  id: "the-art-of-doing-nothing",
  number: "01",
  category: "Slow Living",
  readTime: "8 min read",
  title: "The Art of Doing Nothing",
  standfirst:
    "On the island, stillness is not empty — it is the whole point. A meditation on hammocks, horizon lines, and the quiet luxury of unhurried time.",
  image:
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=80",
  alt: "Lounge chairs resting on white sand at dusk, facing a still turquoise sea",
};

const STORIES = [
  {
    id: "seven-days-on-the-island",
    number: "02",
    category: "Itinerary",
    readTime: "6 min read",
    title: "Seven Days on the Island",
    standfirst:
      "One week, no plans — how seven days unfold when the tide writes the schedule.",
    excerpt:
      "Day one, you slow down. By day three, you have forgotten what day it is. By day seven, you understand why no one ever wants to leave.",
    image:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1600&q=80",
    alt: "An aerial view of a tropical island shore, waves breaking softly onto white sand",
  },
  {
    id: "inside-the-solara-estate",
    number: "03",
    category: "The Villas",
    readTime: "5 min read",
    title: "Inside the Solara Estate",
    standfirst:
      "Four bedrooms, a private beach, and a philosophy of quiet — a walk through the crown of the island.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    alt: "The Solara Estate's pool terrace and pavilion in warm late-afternoon light",
  },
  {
    id: "where-the-ocean-meets-the-sky",
    number: "04",
    category: "Horizons",
    readTime: "4 min read",
    title: "Where the Ocean Meets the Sky",
    standfirst:
      "On the water at golden hour, the horizon disappears — and so does everything else.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80",
    alt: "Open ocean rolling toward the horizon under a wide evening sky",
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

function StoryMeta({ story, className = "" }) {
  return (
    <p
      className={`text-[10px] font-medium uppercase tracking-[0.3em] text-gold ${className}`}
    >
      No. {story.number}&ensp;·&ensp;{story.category}&ensp;·&ensp;
      {story.readTime}
    </p>
  );
}

export default function Journal() {
  const [second, third, fourth] = STORIES;

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="bg-sand text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Masthead */}
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-ink/15 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                The Journal
              </p>
              <h2
                id="journal-heading"
                className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
              >
                Stories from the island.
              </h2>
            </div>
            <p className="font-serif text-lg font-light italic text-ink/50">
              Issue No. 01 — The Island Issue
            </p>
          </div>
        </Reveal>

        {/* Feature story — No. 01 */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <article id={FEATURE.id} className="group">
            <Reveal>
              <div className="aspect-[16/10] overflow-hidden bg-sand/40 sm:aspect-[21/9]">
                <img
                  src={FEATURE.image}
                  alt={FEATURE.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12">
              <Reveal delay={100} className="lg:col-span-7">
                <StoryMeta story={FEATURE} />
                <h3 className="mt-5 font-serif text-4xl font-light leading-[1.08] text-ink transition-colors duration-500 group-hover:text-gold sm:text-5xl lg:text-6xl">
                  {FEATURE.title}
                </h3>
              </Reveal>
              <Reveal
                delay={200}
                className="lg:col-span-4 lg:col-start-9 lg:self-end"
              >
                <p className="font-serif text-xl font-light italic leading-relaxed text-ink/60">
                  {FEATURE.standfirst}
                </p>
                <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.3em] text-ink/55">
                  Written on the island
                </p>
              </Reveal>
            </div>
          </article>
        </div>

        {/* Story No. 02 — editorial row */}
        <div className="mt-24 sm:mt-32 lg:mt-36">
          <article id={second.id} className="group">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <Reveal className="lg:col-span-6">
                <div className="aspect-[4/3] overflow-hidden bg-ivory/60">
                  <img
                    src={second.image}
                    alt={second.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
              </Reveal>

              <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
                <StoryMeta story={second} />
                <h3 className="mt-5 font-serif text-3xl font-light leading-[1.12] text-ink transition-colors duration-500 group-hover:text-gold sm:text-4xl lg:text-5xl">
                  {second.title}
                </h3>
                <p className="mt-6 font-serif text-lg font-light italic leading-relaxed text-ink/60 sm:text-xl">
                  {second.standfirst}
                </p>
                <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-ink/60">
                  {second.excerpt}
                </p>
              </Reveal>
            </div>
          </article>
        </div>

        {/* Stories No. 03 & 04 — asymmetric duo */}
        <div className="mt-24 grid grid-cols-1 gap-14 sm:mt-32 lg:mt-36 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          <Reveal className="lg:col-span-5">
            <article id={third.id} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-ivory/60">
                <img
                  src={third.image}
                  alt={third.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
              <StoryMeta story={third} className="mt-6" />
              <h3 className="mt-4 font-serif text-3xl font-light leading-[1.12] text-ink transition-colors duration-500 group-hover:text-gold sm:text-4xl">
                {third.title}
              </h3>
              <p className="mt-4 max-w-md font-serif text-lg font-light italic leading-relaxed text-ink/60">
                {third.standfirst}
              </p>
            </article>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7 lg:mt-28">
            <article id={fourth.id} className="group">
              <div className="aspect-[16/10] overflow-hidden bg-ivory/60">
                <img
                  src={fourth.image}
                  alt={fourth.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
              <StoryMeta story={fourth} className="mt-6" />
              <h3 className="mt-4 font-serif text-3xl font-light leading-[1.12] text-ink transition-colors duration-500 group-hover:text-gold sm:text-4xl">
                {fourth.title}
              </h3>
              <p className="mt-4 max-w-md font-serif text-lg font-light italic leading-relaxed text-ink/60">
                {fourth.standfirst}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Colophon line */}
        <Reveal className="mt-24 sm:mt-32">
          <p className="border-t border-ink/15 pt-8 text-center font-serif text-base font-light italic text-ink/50">
            New stories are written each season — slowly, between swims, and
            always by hand.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
