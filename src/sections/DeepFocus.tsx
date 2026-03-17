import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DeepFocus = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      // Headline from left
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Body + CTA from bottom
      scrollTl.fromTo(
        bodyRef.current,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // Phone from right
      scrollTl.fromTo(
        phoneRef.current,
        { x: '60vw', rotateZ: 28, opacity: 0 },
        { x: 0, rotateZ: 10, opacity: 1, ease: 'none' },
        0.06
      );

      // Dots
      scrollTl.fromTo(
        dotsRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0.2
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        [headlineRef.current, bodyRef.current],
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        phoneRef.current,
        { x: 0, rotateZ: 10, opacity: 1 },
        { x: '40vw', rotateZ: 24, opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="section-pinned bg-offwhite dark:bg-nearblack flex items-center justify-center transition-colors duration-300"
    >
      <div className="w-full h-full relative">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute left-[6vw] top-[22vh] w-[46vw] will-change-transform"
        >
          <h2 className="heading-section text-textprimary dark:text-offwhite">
            DEEP FOCUS,
            <br />
            LESS STRESS.
          </h2>
        </div>

        {/* Body + CTA */}
        <div
          ref={bodyRef}
          className="absolute left-[6vw] top-[56vh] w-[34vw] will-change-transform"
        >
          <p className="body-text text-textprimary/70 dark:text-offwhite/70 mb-8">
            Block distractions, set intentions, and finish your most important work before lunch.
          </p>
          <button className="group flex items-center gap-2 text-coral font-display font-semibold text-sm hover:gap-4 transition-all duration-300">
            See how Focus mode works
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Phone Mockup */}
        <div
          ref={phoneRef}
          className="absolute left-[60vw] top-[18vh] w-[34vw] max-w-[420px] will-change-transform"
          style={{ transform: 'rotateZ(10deg)' }}
        >
          <div className="phone-mockup">
            <img
              src="/images/focus-phone.jpg"
              alt="Focus Mode"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Dot Grid */}
        <div
          ref={dotsRef}
          className="absolute left-[54vw] top-[76vh] grid grid-cols-3 gap-2"
        >
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-coral"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeepFocus;
