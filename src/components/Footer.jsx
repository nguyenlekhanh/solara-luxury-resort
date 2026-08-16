const FOOTER_LINKS = [
  { label: "Stay", href: "#villas" },
  { label: "Villas", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellness", href: "#wellness" },
  { label: "Dining", href: "#dining" },
  { label: "Journal", href: "#journal" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Pinterest", href: "https://www.pinterest.com" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-20 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              aria-label="SOLARA — back to top"
              className="font-serif text-2xl font-medium uppercase tracking-[0.42em] text-ivory transition-colors duration-300 hover:text-gold"
            >
              Solara
            </a>
            <p className="mt-5 max-w-xs font-serif text-lg font-light italic text-ivory/50">
              Leave ordinary behind.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Explore
            </p>
            <ul className="mt-6 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[11px] font-light uppercase tracking-[0.22em] text-ivory/70 transition-colors duration-300 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact · Social · Location */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Contact
            </p>
            <a
              href="mailto:concierge@solara.example"
              className="mt-6 inline-block font-serif text-xl font-light text-ivory transition-colors duration-300 hover:text-gold"
            >
              concierge@solara.example
            </a>

            <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Social
            </p>
            <ul className="mt-6 flex gap-8">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-light uppercase tracking-[0.22em] text-ivory/70 transition-colors duration-300 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Location
            </p>
            <p className="mt-6 font-serif text-xl font-light italic text-ivory">
              Somewhere beyond the ordinary.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[10px] uppercase tracking-[0.22em] text-ivory/60 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p>© 2026 SOLARA</p>
          <ul className="flex gap-8">
            <li>
              <a href="#" className="transition-colors duration-300 hover:text-ivory">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors duration-300 hover:text-ivory">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
