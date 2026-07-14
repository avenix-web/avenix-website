import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import { FAQS } from '../data/siteData';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions,"
        highlight="answered."
        subtitle="Everything you need to know before starting a project with Avenix Technology."
      />

      <div className="mx-auto mt-14 max-w-3xl space-y-4">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.question} className="glass-card overflow-hidden !p-0">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-semibold">{item.question}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-gradient-soft text-brand-blue-600 dark:text-brand-blue-400"
                >
                  <FiPlus />
                </motion.span>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
