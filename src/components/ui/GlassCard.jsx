import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function GlassCard({ children, className = '', delay = 0, hover = true, as: Tag = motion.div }) {
  return (
    <Tag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass-card p-8',
        hover &&
          'hover:-translate-y-2 hover:border-brand-blue-600/40 hover:shadow-soft-lg',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
