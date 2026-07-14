import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import { PROCESS_STEPS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const lineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!lineRef.current || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: 0.6,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Our Process"
        title="A clear path from"
        highlight="idea to launch."
        subtitle="Seven structured stages keep every project transparent, on schedule, and easy to track."
      />

      <div ref={containerRef} className="relative mx-auto mt-20 max-w-3xl">
        {/* Track + animated progress line */}
        <div className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-brand-ink-900/10 dark:bg-white/10 sm:left-1/2" />
        <div
          ref={lineRef}
          className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-brand-gradient sm:left-1/2"
        />

        <div className="space-y-12">
          {PROCESS_STEPS.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55 }}
                className={`relative flex items-start gap-6 sm:w-1/2 ${
                  isLeft ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10 sm:text-left'
                }`}
              >
                <div className="absolute -left-0 top-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white shadow-glow sm:left-auto sm:right-auto sm:static">
                  {item.step}
                </div>
                <div className="glass-card flex-1 p-6">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
