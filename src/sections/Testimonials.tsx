import { useRef, useLayoutEffect, useState, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    avatar: '/images/avatar1.jpg',
    name: 'Sarah Chen',
    role: 'Product Designer',
    quote: 'I finally finish my deep work before noon. This app changed how I approach my mornings completely.',
    rating: 5,
  },
  {
    avatar: '/images/avatar2.jpg',
    name: 'Marcus Johnson',
    role: 'Software Engineer',
    quote: 'The habit reminders feel supportive, not pushy. I have built a consistent meditation practice in just 3 weeks.',
    rating: 5,
  },
  {
    avatar: '/images/avatar3.jpg',
    name: 'Emily Roberts',
    role: 'Marketing Manager',
    quote: 'Best planner I have used — and I have tried them all. The focus mode is a genuine game changer.',
    rating: 5,
  },
  {
    avatar: '/images/avatar4.jpg',
    name: 'David Kim',
    role: 'Freelance Writer',
    quote: 'My calendar actually feels calm now. No more overwhelming to-do lists or missed deadlines.',
    rating: 5,
  },
  {
    avatar: '/images/avatar5.jpg',
    name: 'Lisa Thompson',
    role: 'Startup Founder',
    quote: 'I build habits without burning out. The gentle nudges keep me on track without the guilt.',
    rating: 5,
  },
];

const AUTOPLAY_DELAY = 4500;

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number, dir: 1 | -1) => {
    setDirection(dir);
    setActive(index);
  }, []);

  const next = useCallback(() => {
    goTo((active + 1) % testimonials.length, 1);
  }, [active, goTo]);

  const prev = useCallback(() => {
    goTo((active - 1 + testimonials.length) % testimonials.length, -1);
  }, [active, goTo]);

  // Auto-play
  useEffect(() => {
    timerRef.current = setTimeout(next, AUTOPLAY_DELAY);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, next]);

  // Scroll entrance animation for header
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  const t = testimonials[active];

  return (
    <div
      ref={sectionRef}
      className="relative bg-offwhite dark:bg-nearblack py-20 lg:py-32 transition-colors duration-300 overflow-hidden"
    >
      <div className="w-full px-6 lg:px-[6vw] max-w-5xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12 lg:mb-16 text-center">
          <h2 className="heading-section text-textprimary dark:text-offwhite mb-4">
            LOVED BY THOUSANDS
          </h2>
          <p className="body-text text-textprimary/60 dark:text-offwhite/60">
            Real people, real routines.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative flex flex-col items-center">
          <div className="w-full max-w-3xl mx-auto">
            {/* Dark card */}
            <div className="relative bg-[#13182b] dark:bg-[#0d1120] rounded-3xl p-8 md:p-10 shadow-2xl border border-white/5 overflow-hidden min-h-[220px] flex items-center">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={active}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: [0.32, 0, 0.18, 1] }}
                  className="w-full"
                >
                  <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                    {/* Avatar column */}
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white/10 bg-gray-700">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Quote badge */}
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-coral rounded-full flex items-center justify-center shadow-lg">
                        <Quote className="w-4 h-4 text-white fill-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Stars */}
                      <div className="flex gap-1 mb-3">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="font-body text-white/90 leading-relaxed text-base md:text-lg mb-5">
                        &ldquo;{t.quote}&rdquo;
                      </p>

                      {/* Author */}
                      <div>
                        <p className="font-display font-bold text-white text-sm md:text-base">
                          {t.name}
                        </p>
                        <p className="font-body text-sm text-white/50">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls Row */}
          <div className="flex items-center gap-5 mt-8">
            {/* Prev Arrow */}
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-textprimary/10 dark:bg-white/10 hover:bg-coral hover:text-white text-textprimary dark:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 border border-black/10 dark:border-white/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dot Indicators */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > active ? 1 : -1)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === active ? '28px' : '8px',
                    height: '8px',
                    background: i === active ? '#FF6A3D' : 'rgba(0,0,0,0.2)',
                  }}
                />
              ))}
            </div>

            {/* Next Arrow */}
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-textprimary/10 dark:bg-white/10 hover:bg-coral hover:text-white text-textprimary dark:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 border border-black/10 dark:border-white/10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
