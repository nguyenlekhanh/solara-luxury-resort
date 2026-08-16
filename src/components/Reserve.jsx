import { useEffect, useRef, useState } from "react";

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

export default function Reserve() {
  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="bg-ivory text-ink"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-48">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Reserve
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
            </p>
            <h2
              id="reserve-heading"
              className="mt-6 font-serif text-5xl font-light leading-[1.08] text-ink sm:text-6xl lg:text-7xl"
            >
              Begin your stay.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[15px] font-light leading-relaxed text-ink/75">
              Share a few details and our reservations team will compose your
              stay — villa, table and sanctuary — around you. Every journey is
              written by hand, one guest at a time.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:reservations@solara.com"
                className="inline-flex w-full items-center justify-center bg-forest px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink sm:w-auto"
              >
                reservations@solara.com
              </a>
              <a
                href="tel:+9604001200"
                className="inline-flex w-full items-center justify-center border border-ink/25 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory sm:w-auto"
              >
                +960 400 1200
              </a>
            </div>
          </Reveal>

          <Reveal delay={250}>
            <dl className="mt-16 grid grid-cols-1 gap-8 border-t border-ink/10 pt-10 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                  Reservations
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  Daily, dawn to dusk
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                  Arrival
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  By seaplane or yacht
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
                  Concierge
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-ink">
                  At your side, always
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
