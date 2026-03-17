import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Apple, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ClosingCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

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
      // Headline from top
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Subcopy
      scrollTl.fromTo(
        subcopyRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // Phone from bottom
      scrollTl.fromTo(
        phoneRef.current,
        { y: '90vh', rotateZ: -22, scale: 0.9, opacity: 0 },
        { y: 0, rotateZ: -6, scale: 1, opacity: 0.9, ease: 'none' },
        0.08
      );

      // CTA + badges
      scrollTl.fromTo(
        [ctaRef.current, badgesRef.current],
        { y: '16vh', scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, stagger: 0.02, ease: 'none' },
        0.14
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%) - Keep visible until 95%
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subcopyRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        badgesRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        phoneRef.current,
        { y: 0, opacity: 0.9 },
        { y: '12vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="download"
      ref={sectionRef}
      className="section-pinned bg-offwhite dark:bg-nearblack flex items-center justify-center transition-colors duration-300"
    >
      <div className="w-full h-full relative">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute left-1/2 top-[22vh] -translate-x-1/2 text-center will-change-transform z-20"
        >
          <h2 className="heading-section text-textprimary dark:text-offwhite">
            DOWNLOAD
            <br />
            TODAY.
          </h2>
        </div>

        {/* Subcopy */}
        <p
          ref={subcopyRef}
          className="absolute left-1/2 top-[48vh] -translate-x-1/2 body-text text-textsecondary text-center z-20"
        >
          Start your free 14-day trial. No card required.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          className="absolute left-1/2 top-[60vh] -translate-x-1/2 btn-coral z-20 min-w-[260px]"
        >
          Get the app
        </button>

        {/* App Store Badges */}
        <div
          ref={badgesRef}
          className="absolute left-1/2 top-[72vh] -translate-x-1/2 flex gap-4 z-20"
        >
          <button className="flex items-center gap-2 bg-nearblack text-white px-5 py-3 rounded-xl hover:scale-105 transition-transform duration-300">
            <Apple className="w-6 h-6" />
            <div className="text-left">
              <span className="block text-[10px] opacity-70">Download on the</span>
              <span className="block font-display font-semibold text-sm">App Store</span>
            </div>
          </button>
          <button className="flex items-center gap-2 bg-nearblack text-white px-5 py-3 rounded-xl hover:scale-105 transition-transform duration-300">
            <Play className="w-6 h-6" />
            <div className="text-left">
              <span className="block text-[10px] opacity-70">Get it on</span>
              <span className="block font-display font-semibold text-sm">Google Play</span>
            </div>
          </button>
        </div>

        {/* Phone Mockup (behind text) */}
        <div
          ref={phoneRef}
          className="absolute left-1/2 top-[56vh] -translate-x-1/2 w-[28vw] max-w-[360px] will-change-transform z-10"
          style={{ transform: 'translateX(-50%) rotateZ(-6deg)' }}
        >
          <motion.div
            className="phone-mockup opacity-90"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/images/closing-phone.jpg"
              alt="Download AppLaunch Pro"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ClosingCTA;
