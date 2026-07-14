import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import { WHY_CHOOSE_US } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-brand-ink-950/[0.02] dark:bg-white/[0.02]" />
      <div className="section-container">
        <SectionHeading
          eyebrow="Why Avenix"
          title="We build with"
          highlight="purpose."
          subtitle="Our goal is simple — build high quality digital products that help businesses grow and succeed."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="glass-card p-6 hover:border-brand-blue-600/40"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-white">
                <FiCheck size={16} />
              </div>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
