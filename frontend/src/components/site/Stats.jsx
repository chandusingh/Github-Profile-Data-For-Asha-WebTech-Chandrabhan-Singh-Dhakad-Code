import { STATS } from "../../data/content";
import { SectionHead } from "./Reveal";

export const Stats = () => (
  <section id="stats" data-testid="stats-section" className="py-20 md:py-28" aria-labelledby="stats-heading">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <SectionHead id="stats" kicker="Asha WebTech in numbers" title={<span id="stats-heading">Clients, projects and experience</span>}
        note="Client and project counts are updated every week." />
      <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
        {STATS.map((s, i) => (
          <div key={s.label} className="stat-cell">
            <dt className="sr-only">{s.label}</dt>
            <dd data-testid={`stat-${i}`} className="font-display text-5xl md:text-6xl tracking-tight" style={{ color: s.color }}>
              {s.value}
            </dd>
            <dd className="mt-3 text-sm text-zinc-300" aria-hidden="true">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
