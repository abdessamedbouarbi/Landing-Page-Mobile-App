import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Headline animation
      tl.fromTo(
        headlineRef.current?.querySelectorAll('.word') || [],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.03, duration: 0.8 },
        0.2
      );

      // Subheadline
      tl.fromTo(
        subheadRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.5
      );

      // CTA button
      tl.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.6
      );

      // Phone mockup
      tl.fromTo(
        phoneRef.current,
        { x: '40vw', rotateZ: 28, scale: 0.92, opacity: 0 },
        { x: 0, rotateZ: 8, scale: 1, opacity: 1, duration: 1 },
        0.3
      );

      // Dots
      tl.fromTo(
        dotsRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5 },
        0.8
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineRef.current, subheadRef.current, ctaRef.current], {
              x: 0, opacity: 1
            });
            gsap.set(phoneRef.current, { x: 0, rotateZ: 8, opacity: 1 });
          }
        }
      });

      // ENTRANCE (0-30%): Micro parallax only (elements already visible from load animation)
      scrollTl.fromTo(
        phoneRef.current,
        { y: 0 },
        { y: -10, ease: 'none' },
        0
      );
      scrollTl.to(
        phoneRef.current,
        { y: 0, ease: 'none' },
        0.3
      );

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        [headlineRef.current, subheadRef.current, ctaRef.current],
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        phoneRef.current,
        { x: 0, rotateZ: 8, opacity: 1 },
        { x: '55vw', rotateZ: 22, opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToDownload = () => {
    const element = document.getElementById('download');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={sectionRef}
      className="section-pinned bg-offwhite dark:bg-nearblack flex items-center justify-center transition-colors duration-300"
    >
      <div className="w-full h-full relative px-6 lg:px-0">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute left-[6vw] top-[18vh] w-[52vw] z-10"
        >
          <h1 className="heading-display text-textprimary dark:text-offwhite">
            <span className="word inline-block">YOUR</span>{' '}
            <span className="word inline-block">DAY,</span>
            <br />
            <span className="word inline-block">BEAUTIFULLY</span>
            <br />
            <span className="word inline-block">BALANCED.</span>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="absolute left-[6vw] top-[62vh] w-[34vw] body-text text-textsecondary dark:text-offwhite/80 z-10"
        >
          A calm, clever planner that protects your time and energy.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={scrollToDownload}
          className="absolute left-[6vw] top-[74vh] btn-coral z-10 min-w-[220px]"
        >
          Download the app
        </button>

        {/* Phone Mockup */}
        <div
          ref={phoneRef}
          className="absolute left-[58vw] top-[18vh] w-[34vw] max-w-[420px] will-change-transform"
          style={{ transform: 'rotateZ(8deg)' }}
        >
          <div className="phone-mockup">
            <img
              src="/images/hero-phone.jpg"
              alt="AppLaunch Pro App"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Dot Grid */}
        <div
          ref={dotsRef}
          className="absolute left-[54vw] top-[74vh] grid grid-cols-3 gap-2"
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

export default HeroSection;
