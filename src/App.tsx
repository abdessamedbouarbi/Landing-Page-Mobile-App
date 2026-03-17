import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Import sections
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import FeaturesOverview from './sections/FeaturesOverview';
import DeepFocus from './sections/DeepFocus';
import Habits from './sections/Habits';
import Insights from './sections/Insights';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import FAQ from './sections/FAQ';
import ClosingCTA from './sections/ClosingCTA';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for all sections to mount before setting up global snap
    const timer = setTimeout(() => {
      setupGlobalSnap();
    }, 1000);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  const setupGlobalSnap = () => {
    const pinned = ScrollTrigger.getAll()
      .filter(st => st.vars.pin)
      .sort((a, b) => a.start - b.start);

    const maxScroll = ScrollTrigger.maxScroll(window);
    if (!maxScroll || pinned.length === 0) return;

    const pinnedRanges = pinned.map(st => ({
      start: st.start / maxScroll,
      end: (st.end ?? st.start) / maxScroll,
      center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
    }));

    ScrollTrigger.create({
      snap: {
        snapTo: (value: number) => {
          const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
          if (!inPinned) return value;

          const target = pinnedRanges.reduce((closest, r) =>
            Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
            pinnedRanges[0]?.center ?? 0);

          return target;
        },
        duration: { min: 0.15, max: 0.35 },
        delay: 0,
        ease: "power2.out"
      }
    });
  };

  return (
    <div ref={mainRef} className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero - pin: true */}
        <section className="relative z-10">
          <HeroSection />
        </section>

        {/* Section 2: Features Overview - pin: true */}
        <section className="relative z-20">
          <FeaturesOverview />
        </section>

        {/* Section 3: Deep Focus - pin: true */}
        <section className="relative z-30">
          <DeepFocus />
        </section>

        {/* Section 4: Habits - pin: true */}
        <section className="relative z-40">
          <Habits />
        </section>

        {/* Section 5: Insights - pin: true */}
        <section className="relative z-50">
          <Insights />
        </section>

        {/* Section 6: Testimonials - pin: false */}
        <section className="relative z-[60]">
          <Testimonials />
        </section>

        {/* Section 7: Pricing - pin: true */}
        <section className="relative z-[70]">
          <Pricing />
        </section>

        {/* Section 8: FAQ - pin: false */}
        <section className="relative z-[80]">
          <FAQ />
        </section>

        {/* Section 9: Closing CTA - pin: true */}
        <section className="relative z-[90]">
          <ClosingCTA />
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
