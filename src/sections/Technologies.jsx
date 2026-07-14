import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { TECHNOLOGIES } from '../data/siteData';

export default function Technologies() {
  return (
    <section id="technologies" className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Technologies"
        title="A modern stack,"
        highlight="chosen deliberately."
        subtitle="We work with proven, production-grade technologies across the full stack — nothing experimental in ways that put your product at risk."
      />

      <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {TECHNOLOGIES.map((tech, i) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: (i % 10) * 0.04 }}
            whileHover={{ y: -6, scale: 1.04 }}
            className="glass-card flex items-center justify-center px-4 py-6 text-center text-sm font-semibold hover:border-brand-blue-600/40"
          >
            {tech}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
