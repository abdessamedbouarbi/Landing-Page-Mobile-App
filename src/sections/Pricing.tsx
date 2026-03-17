import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Headline entrance
      gsap.fromTo(
        headlineRef.current,
        { y: -40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards staggered entrance
      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      gsap.fromTo(
        cards || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '',
      description: 'Core planning',
      features: ['Smart scheduling', 'Basic reminders', 'Weekly insights', '1 calendar'],
      color: 'bg-mint',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: '/mo',
      description: 'Focus + habits',
      features: ['Everything in Free', 'Focus mode', 'Habit chains', 'Advanced reports', 'Unlimited calendars'],
      color: 'bg-lavender',
      highlighted: true,
    },
    {
      name: 'Teams',
      price: '$12',
      period: '/seat',
      description: 'Collaborate',
      features: ['Everything in Pro', 'Shared schedules', 'Team priorities', 'Admin controls', 'API access'],
      color: 'bg-lemon',
      highlighted: false,
    },
  ];

  return (
    <div
      id="pricing"
      ref={sectionRef}
      className="bg-offwhite dark:bg-nearblack transition-colors duration-300 pt-28 pb-24 w-full flex flex-col items-center"
    >
      {/* Headline */}
      <div ref={headlineRef} className="text-center mb-14 px-6 w-full">
        <h2 className="heading-section text-textprimary dark:text-offwhite mb-3">
          SIMPLE PRICING.
        </h2>
        <p className="body-text text-textsecondary dark:text-offwhite/70">
          Start free. Upgrade when you are ready.
        </p>
      </div>

      {/* Pricing Cards */}
      <div
        ref={cardsRef}
        className="w-full max-w-5xl px-6 flex flex-col sm:flex-row justify-center items-stretch gap-6"
      >
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card flex-1 min-w-0 ${plan.highlighted ? 'sm:scale-105' : ''}`}
          >
            <div
              className={`${plan.color} rounded-3xl shadow-card border h-full flex flex-col p-6 lg:p-8 ${plan.highlighted ? 'border-coral ring-2 ring-coral' : 'border-black/5'
                }`}
            >
              {plan.highlighted && (
                <span className="inline-block self-start bg-coral text-white font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                  Most popular
                </span>
              )}

              <h3 className="font-display font-bold text-2xl text-textprimary mb-1">
                {plan.name}
              </h3>
              <p className="font-body text-sm text-textsecondary mb-3">
                {plan.description}
              </p>
              <p className="font-display font-black text-4xl text-textprimary mb-6">
                {plan.price}
                {plan.period && (
                  <span className="text-xl font-semibold text-textsecondary">{plan.period}</span>
                )}
              </p>

              <ul className="space-y-3 flex-1 mb-6">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-coral flex-shrink-0" />
                    <span className="font-body text-sm text-textprimary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-display font-semibold text-sm transition-all duration-300 ${plan.highlighted
                    ? 'bg-coral text-white hover:shadow-lg hover:scale-105'
                    : 'bg-white text-textprimary border border-black/10 hover:bg-black/5'
                  }`}
              >
                Get started
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
