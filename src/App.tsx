import { Footer, FloatingActions, Header, IndexRail, useActiveSection } from "./components/chrome";
import { About, Hero, Products, Stats } from "./sections/Top";
import { Investment, Kitchen, PackageSection, Process, Requirements, Why } from "./sections/Franchise";
import { Enquiry, Faq, Gallery } from "./sections/Close";

export default function App() {
  const active = useActiveSection();

  return (
    <div className="grain relative min-h-screen bg-cream">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-[13px] focus:font-bold focus:uppercase focus:tracking-[0.14em] focus:text-ivory"
      >
        Skip to content
      </a>

      <Header active={active} />
      <IndexRail active={active} />

      <main>
        <Hero />
        <About />
        <Stats />
        <Products />
        <Why />
        <Investment />
        <PackageSection />
        <Kitchen />
        <Process />
        <Requirements />
        <Gallery />
        <Faq />
        <Enquiry />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
