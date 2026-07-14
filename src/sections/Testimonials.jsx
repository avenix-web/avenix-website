import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), []);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = TESTIMONIALS[index];

  return (
    <section className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Testimonials"
        title="What our"
        highlight="clients say."
        subtitle="Real feedback from the founders and teams we've partnered with."
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card p-10 text-center"
          >
            <div className="flex justify-center gap-1 text-brand-blue-500">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FiStar key={i} fill="currentColor" />
              ))}
            </div>
            <p className="mt-6 text-lg leading-relaxed text-brand-ink-900/80 dark:text-white/80">
              “{t.quote}”
            </p>
            <div className="mt-6">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-brand-ink-900/50 dark:text-white/50">{t.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full glass transition hover:border-brand-blue-600/40"
          >
            <FiChevronLeft />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-brand-gradient' : 'w-2 bg-brand-ink-900/15 dark:bg-white/15'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full glass transition hover:border-brand-blue-600/40"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
