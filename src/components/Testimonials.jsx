import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    id: "elena-marcus",
    quote:
      "We arrived as guests and left feeling like we had remembered how to slow down. The island has a way of teaching you that.",
    name: "Elena & Marcus",
    detail: "The Solara Estate · March 2026",
  },
  {
    id: "priya-dev",
    quote:
      "Dinner on the sand, a few lanterns, no shoes. It was the simplest evening of our lives — and the one we still talk about.",
    name: "Priya & Dev",
    detail: "Sunset Residence · February 2026",
  },
  {
    id: "james-h",
    quote:
      "Every detail was considered, yet nothing ever felt arranged. That balance is the rarest kind of luxury.",
    name: "James H.",
    detail: "Ocean Villa · October 2025",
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

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-sand text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        {/* Section header */}
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Guest Voices
          </p>
          <h2
            id="testimonials-heading"
            className="mt-6 font-serif text-4xl font-light leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            In their own words.
          </h2>
        </Reveal>

        {/* Three voices */}
        <div className="mt-16 grid grid-cols-1 gap-14 sm:mt-20 lg:mt-24 lg:grid-cols-3 lg:gap-0">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal
              key={testimonial.id}
              delay={index * 150}
              className={index > 0 ? "lg:border-l lg:border-ink/10 lg:pl-12" : ""}
            >
              <figure className={index > 0 ? "lg:pr-2" : "lg:pr-12"}>
                <span
                  aria-hidden="true"
                  className="font-serif text-6xl leading-none text-gold"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 font-serif text-2xl font-light leading-relaxed text-ink">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-ink">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ink/50">
                    {testimonial.detail}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
