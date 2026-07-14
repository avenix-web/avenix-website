import { useCountUp } from '../hooks/useCountUp';
import { STATS } from '../data/siteData';

function StatItem({ value, suffix, label }) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl font-bold gradient-text sm:text-5xl">
        {current}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-white/70">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand-ink-950 py-20 text-white">
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-blue-600/20 blur-[120px]" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-violet-600/20 blur-[120px]" />
      <div className="section-container relative grid grid-cols-2 gap-10 lg:grid-cols-4">
        {STATS.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
