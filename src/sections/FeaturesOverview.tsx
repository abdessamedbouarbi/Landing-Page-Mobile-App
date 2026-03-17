import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Calendar, Timer, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeaturesOverview = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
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
      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: '40vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      // Phone
      scrollTl.fromTo(
        phoneRef.current,
        { y: '90vh', rotateZ: -28, scale: 0.86, opacity: 0 },
        { y: 0, rotateZ: -6, scale: 1, opacity: 1, ease: 'none' },
        0.06
      );

      // Cards
      const cards = cardsRef.current?.querySelectorAll('.feature-card');
      scrollTl.fromTo(
        cards || [],
        { y: '30vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, ease: 'none' },
        0.12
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
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-35vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        phoneRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '-45vh', scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cards || [],
        { y: 0, opacity: 1 },
        { y: '25vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Calendar,
      title: 'Smart schedule',
      description: 'Auto-block your deep work.',
      color: 'bg-mint',
    },
    {
      icon: Timer,
      title: 'Focus mode',
      description: 'One task at a time.',
      color: 'bg-lavender',
    },
    {
      icon: Heart,
      title: 'Daily wellness',
      description: 'Breathe, move, reset.',
      color: 'bg-lemon',
    },
  ];

  return (
    <div
      id="features"
      ref={sectionRef}
      className="section-pinned bg-offwhite dark:bg-nearblack flex items-center justify-center transition-colors duration-300"
    >
      <div className="w-full h-full relative">
        {/* Giant Centered Text */}
        <div
          ref={headlineRef}
          className="absolute left-1/2 top-[12vh] -translate-x-1/2 text-center will-change-transform"
        >
          <h2 className="heading-section text-textprimary dark:text-offwhite">
            PLAN.
            <br />
            FOCUS & RECHARGE.
          </h2>
        </div>

        {/* Phone Mockup */}
        <div
          ref={phoneRef}
          className="absolute left-1/2 top-[32vh] -translate-x-1/2 w-[30vw] max-w-[380px] will-change-transform"
          style={{ transform: 'translateX(-50%) rotateZ(-6deg)' }}
        >
          <motion.div
            className="phone-mockup"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/images/hero-phone.jpg"
              alt="App Features"
              className="w-full h-auto"
            />
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div
          ref={cardsRef}
          className="absolute left-1/2 top-[74vh] -translate-x-1/2 w-[78vw] max-w-[1000px] flex justify-center gap-[3vw]"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card w-[22vw] max-w-[280px] min-h-[160px]"
            >
              <div className={`${feature.color} rounded-3xl shadow-card border border-black/5 p-6 h-full flex flex-col items-center text-center`}>
                <feature.icon className="w-10 h-10 text-textprimary dark:text-textprimary mb-4" />
                <h3 className="font-display font-bold text-lg text-textprimary dark:text-textprimary mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-sm text-textsecondary dark:text-textsecondary">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dot Grid */}
        <div
          ref={dotsRef}
          className="absolute left-[6vw] top-[72vh] grid grid-cols-3 gap-2"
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

export default FeaturesOverview;
