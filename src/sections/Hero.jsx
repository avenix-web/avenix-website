import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import {
  SiReact, SiSpringboot, SiTailwindcss, SiNodedotjs, SiPostgresql, SiDocker,
} from 'react-icons/si';
import { COMPANY } from '../data/siteData';

const FLOATING_ICONS = [
  { Icon: SiReact, color: '#61DAFB', top: '8%', left: '4%', delay: 0 },
  { Icon: SiSpringboot, color: '#6DB33F', top: '68%', left: '2%', delay: 0.6 },
  { Icon: SiTailwindcss, color: '#38BDF8', top: '14%', left: '88%', delay: 0.3 },
  { Icon: SiNodedotjs, color: '#83CD29', top: '78%', left: '86%', delay: 0.9 },
  { Icon: SiPostgresql, color: '#4169E1', top: '42%', left: '92%', delay: 1.2 },
  { Icon: SiDocker, color: '#2496ED', top: '48%', left: '0%', delay: 1.5 },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-40 pb-28 lg:pt-48 lg:pb-36">
      {/* Background gradient wash */}
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-brand-blue-600/20 blur-[140px]" />
      <div className="absolute -right-40 top-60 -z-10 h-[420px] w-[420px] rounded-full bg-brand-violet-600/20 blur-[140px]" />

      {/* Floating tech icons */}
      {FLOATING_ICONS.map(({ Icon, color, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden h-14 w-14 items-center justify-center rounded-2xl glass shadow-soft md:flex"
          style={{ top, left }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 6, delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon size={26} color={color} />
        </motion.div>
      ))}

      <div className="section-container relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mx-auto"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-500" />
          Custom Software & Web Engineering Studio
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl"
        >
          {COMPANY.tagline.split(' into ')[0]} into
          <span className="block gradient-text">Digital Reality</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-brand-ink-900/60 dark:text-white/60 sm:text-lg"
        >
          {COMPANY.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#contact" className="btn-primary group">
            Get Started
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#portfolio" className="btn-secondary group">
            <FiPlay className="text-brand-blue-500" />
            View Portfolio
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 text-sm text-brand-ink-900/60 dark:text-white/60"
        >
          {['Clean & Scalable Code', 'Performance Focused', 'Built for Growth'].map((item) => (
            <div key={item} className="flex flex-col items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-500" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
