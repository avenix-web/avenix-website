import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiAward } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import GlassCard from '../components/ui/GlassCard';
import { COMPANY } from '../data/siteData';

const PILLARS = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    description:
      'To help businesses turn ideas into reliable, scalable digital products — engineered with care, shipped with speed.',
  },
  {
    icon: FiEye,
    title: 'Our Vision',
    description:
      'To be the trusted engineering partner ambitious founders and teams return to at every stage of growth.',
  },
  {
    icon: FiAward,
    title: 'Why Choose Us',
    description:
      'A senior-level team, transparent process, and a genuine focus on quality over shortcuts — every project, every time.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="About Avenix"
        title="We build products that"
        highlight="businesses actually rely on."
        subtitle={COMPANY.description}
      />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, description }, i) => (
          <GlassCard key={title} delay={i * 0.1}>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-blue-600 dark:text-brand-blue-400">
              <Icon size={26} />
            </div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">{description}</p>
          </GlassCard>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative mt-10 overflow-hidden rounded-4xl bg-brand-gradient p-10 text-white shadow-glow lg:p-14"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Founder Note</p>
            <h3 className="mt-4 text-2xl font-bold leading-snug lg:text-3xl">
              Engineering digital products that create real business value.
            </h3>
            <p className="mt-4 max-w-xl text-white/80">
              Every engagement starts with understanding your users and your business goals — not just the feature list.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-black/20 p-5">
              <p className="text-3xl font-bold">10+</p>
              <p className="mt-1 text-sm text-white/70">Projects Built</p>
            </div>
            <div className="rounded-2xl bg-black/20 p-5">
              <p className="text-xl font-bold">Full Stack</p>
              <p className="mt-1 text-sm text-white/70">React + Spring Boot</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
