import { SERVICES, STATS_NOW } from "../../data/content";
import { SectionHead } from "./Reveal";

export const Services = () => (
  <section id="services" data-testid="services-section" className="py-24 md:py-32 bg-[#0B0B10] border-y border-white/10">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <SectionHead id="services" kicker="Services" title="Web, app, SEO and marketing services"
        note="Design, development, launch and marketing, handled by one team." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(220px,auto)] gap-4">
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            data-testid={`service-${i}`}
            className={`bento flex flex-col ${s.span}`}
            style={{ "--accent": s.color }}
          >
            <span className="h-1 w-10 rounded-full" style={{ background: s.color }} aria-hidden="true" />
            <h3 className={`font-display mt-5 tracking-tight ${i === 0 ? "text-3xl md:text-5xl" : "text-2xl"}`}>{s.title}</h3>
            <ul className={`mt-5 grid gap-2 text-sm text-zinc-300 ${i === 0 ? "sm:grid-cols-2" : ""}`}>
              {s.items.map((it) => <li key={it} className="flex gap-2"><span style={{ color: s.color }}>→</span>{it}</li>)}
            </ul>
            {i === 0 && (
              <div className="mt-auto pt-10 flex items-end justify-between gap-4 border-t border-white/10">
                <span className="font-display text-6xl md:text-7xl text-white leading-none">{STATS_NOW.projects}+</span>
                <span className="text-sm text-zinc-300 text-right max-w-[12rem]">projects delivered for clients in 15+ countries</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);
