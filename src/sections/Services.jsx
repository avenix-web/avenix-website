import SectionHeading from '../components/ui/SectionHeading';
import GlassCard from '../components/ui/GlassCard';
import { SERVICES } from '../data/siteData';

export default function Services() {
  return (
    <section id="services" className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Our Services"
        title="Solutions built for"
        highlight="modern businesses."
        subtitle="From business websites to AI-powered platforms, Avenix Technology delivers scalable digital solutions designed for growth."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, description }, i) => (
          <GlassCard key={title} delay={(i % 3) * 0.08} className="group relative overflow-hidden">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-gradient-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-blue-600 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 dark:text-brand-blue-400">
              <Icon size={26} />
            </div>
            <h3 className="relative z-10 text-lg font-semibold">{title}</h3>
            <p className="relative z-10 mt-3 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
              {description}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
