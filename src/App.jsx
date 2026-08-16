import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Villas from "./components/Villas.jsx";
import Experiences from "./components/Experiences.jsx";
import PrivateBeach from "./components/PrivateBeach.jsx";
import Wellness from "./components/Wellness.jsx";
import Dining from "./components/Dining.jsx";
import Journal from "./components/Journal.jsx";
import Reserve from "./components/Reserve.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div id="top" className="bg-forest">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-5 focus:py-3 focus:text-[11px] focus:font-medium focus:uppercase focus:tracking-[0.25em] focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Villas />
        <Experiences />
        <PrivateBeach />
        <Wellness />
        <Dining />
        <Journal />
        <Reserve />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
