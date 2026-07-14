import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function SectionHeading({ eyebrow, title, highlight, subtitle, align = 'center', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-brand-ink-900/60 dark:text-white/60 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
