import { TRUSTED_BY } from '../data/siteData';

export default function TrustedBy() {
  const loop = [...TRUSTED_BY, ...TRUSTED_BY];

  return (
    <section className="border-y border-brand-ink-900/5 py-12 dark:border-white/5">
      <div className="section-container">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-brand-ink-900/40 dark:text-white/40">
          Trusted by ambitious teams
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-brand-ink-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-brand-ink-950" />
        <div className="flex w-max animate-marquee gap-16">
          {loop.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-xl font-bold tracking-tight text-brand-ink-900/25 dark:text-white/25"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
