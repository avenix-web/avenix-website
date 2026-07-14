import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import GlassCard from '../components/ui/GlassCard';
import { PROJECTS } from '../data/projects';

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Our Work"
        title="Projects engineered"
        highlight="for real results."
        subtitle="A selection of products we've designed, built and shipped for startups and growing businesses."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <GlassCard key={project.title} delay={(i % 3) * 0.08} className="group flex flex-col overflow-hidden !p-0">
            <div className="relative flex h-44 items-center justify-center overflow-hidden bg-brand-gradient-soft">
              <FiFolder className="text-5xl text-brand-blue-600/40 transition-transform duration-500 group-hover:scale-110 dark:text-brand-blue-400/40" />
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-brand-ink-950/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <a
                  href={project.live}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-ink-900 transition hover:scale-110"
                  aria-label={`Live demo of ${project.title}`}
                >
                  <FiExternalLink />
                </a>
                <a
                  href={project.github}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-ink-900 transition hover:scale-110"
                  aria-label={`Source code of ${project.title}`}
                >
                  <FiGithub />
                </a>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue-600 dark:text-brand-blue-400">
                {project.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-brand-ink-900/10 px-3 py-1 text-xs text-brand-ink-900/60 dark:border-white/10 dark:text-white/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
