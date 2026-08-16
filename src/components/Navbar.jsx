import { useCallback, useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Stay", href: "#villas" },
  { label: "Villas", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellness", href: "#wellness" },
  { label: "Dining", href: "#dining" },
  { label: "Journal", href: "#journal" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  /* Transparent over the hero, solid ivory once the page scrolls. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll while the mobile menu is open and move focus into it. */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      firstLinkRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* Escape to close, and keep keyboard focus inside the open menu. */
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = headerRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] transition-all duration-500 ${
        solid
          ? "bg-ivory/95 text-ink shadow-[0_1px_0_rgba(26,26,23,0.08)] backdrop-blur-sm"
          : "bg-transparent text-ivory"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12"
      >
        <a
          href="#top"
          aria-label="SOLARA — home"
          className="relative z-50 font-serif text-lg font-medium uppercase tracking-[0.42em] lg:text-[22px]"
        >
          Solara
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative pb-1.5 text-[11px] font-medium uppercase tracking-[0.26em] transition-opacity duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-[width] after:duration-500 after:content-[''] hover:opacity-100 hover:after:w-full focus-visible:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#reserve"
            className={`hidden border px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-300 lg:inline-flex ${
              solid
                ? "border-ink/25 text-ink hover:bg-ink hover:text-ivory"
                : "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest"
            }`}
          >
            Reserve your stay
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu — full-screen editorial overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col bg-ivory px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pt-[calc(6rem+env(safe-area-inset-top))] transition-[opacity,visibility] duration-500 lg:hidden ${
          menuOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <ul className="my-auto flex min-h-0 flex-col justify-center overflow-y-auto">
          {NAV_LINKS.map((link, index) => (
            <li
              key={link.label}
              className={`transition-all duration-500 ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
              style={{ transitionDelay: menuOpen ? `${120 + index * 55}ms` : "0ms" }}
            >
              <a
                ref={index === 0 ? firstLinkRef : null}
                href={link.href}
                onClick={closeMenu}
                className="group flex items-baseline gap-5 border-b border-ink/10 py-4"
              >
                <span className="text-[10px] font-medium tracking-[0.3em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-4xl font-light text-ink transition-colors duration-300 group-hover:text-gold">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div
          className={`transition-all duration-500 ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: menuOpen ? "500ms" : "0ms" }}
        >
          <a
            href="#reserve"
            onClick={closeMenu}
            className="flex w-full items-center justify-center bg-forest px-6 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            Reserve your stay
          </a>
          <p className="mt-6 text-center text-[10px] uppercase tracking-[0.22em] text-ink/50">
            reservations@solara.com&ensp;·&ensp;+960 400 1200
          </p>
        </div>
      </div>
    </header>
  );
}
