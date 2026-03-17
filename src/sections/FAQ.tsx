import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ChevronDown, List, Timer, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Accordion items animation
      const items = accordionRef.current?.querySelectorAll('.faq-item');
      items?.forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: index * 0.06,
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Phone animation
      gsap.fromTo(
        phoneRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: phoneRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Phone parallax
      gsap.to(phoneRef.current, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const faqs = [
    {
      question: 'Can I import my existing calendar?',
      answer: 'Yes! AppLaunch Pro syncs seamlessly with Google Calendar, Outlook, Apple Calendar, and more. Your events will automatically appear in your schedule.',
    },
    {
      question: 'Does it work offline?',
      answer: 'Absolutely. Core features like task management, habit tracking, and focus mode work offline. Your data syncs when you are back online.',
    },
    {
      question: 'How does the free trial work?',
      answer: 'Start with a 14-day free trial of Pro features. No credit card required. Upgrade anytime or continue with the free plan.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes, you can cancel your subscription at any time. You will continue to have access until the end of your billing period.',
    },
    {
      question: 'Is there a student discount?',
      answer: 'We offer 50% off for students and educators. Verify your status with your .edu email to unlock the discount.',
    },
    {
      question: 'What platforms are supported?',
      answer: 'AppLaunch Pro is available on iOS, Android, Web, Mac, and Windows. Your data syncs across all your devices.',
    },
  ];

  return (
    <div
      id="faq"
      ref={sectionRef}
      className="relative bg-offwhite dark:bg-nearblack py-20 lg:py-32 overflow-hidden transition-colors duration-300"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column - Title & Accordion */}
          <div className="flex-1 lg:max-w-[52vw]">
            {/* Title */}
            <div ref={titleRef} className="mb-10">
              <h2 className="heading-section text-textprimary dark:text-offwhite">
                QUESTIONS,
                <br />
                ANSWERED.
              </h2>
            </div>

            {/* Accordion */}
            <div ref={accordionRef} className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item border-b border-black/10 dark:border-white/10"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full py-4 flex items-center justify-between text-left group"
                  >
                    <span className="font-display font-semibold text-lg text-textprimary dark:text-white pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-coral flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 pb-4' : 'max-h-0'
                      }`}
                  >
                    <p className="font-body text-textsecondary dark:text-white/60 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Phone & Cards */}
          <div className="hidden lg:block relative flex-1">
            <div ref={phoneRef} className="relative">
              {/* Phone Mockup */}
              <div className="phone-mockup w-[32vw] max-w-[400px] mx-auto" style={{ transform: 'rotateZ(10deg)' }}>
                <img
                  src="/images/closing-phone.jpg"
                  alt="App FAQ"
                  className="w-full h-auto"
                />
              </div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -left-8 top-10 w-[140px] aspect-square"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-full h-full bg-mint rounded-3xl shadow-card-dark border border-white/10 flex flex-col items-center justify-center p-4">
                  <List className="w-8 h-8 text-textprimary mb-2" />
                  <span className="font-display font-semibold text-xs text-textprimary dark:text-offwhite">Tasks</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-4 top-1/3 w-[120px] aspect-square"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="w-full h-full bg-lavender rounded-3xl shadow-card-dark border border-white/10 flex flex-col items-center justify-center p-4">
                  <Timer className="w-7 h-7 text-textprimary mb-2" />
                  <span className="font-display font-semibold text-xs text-textprimary dark:text-offwhite">Focus</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute left-0 bottom-20 w-[130px] aspect-square"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="w-full h-full bg-lemon rounded-3xl shadow-card-dark border border-white/10 flex flex-col items-center justify-center p-4">
                  <Heart className="w-8 h-8 text-textprimary mb-2" />
                  <span className="font-display font-semibold text-xs text-textprimary dark:text-offwhite">Wellness</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
