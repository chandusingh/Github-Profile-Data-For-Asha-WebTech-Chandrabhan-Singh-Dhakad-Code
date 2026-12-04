import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Shot } from "./Shot";
import { STATS_NOW, WEBSITES } from "../../data/content";

const STACK = [
  { domain: "ashawebtechitsolutions.com", name: "Asha WebTech" },
  { domain: "codelumeitsolution.com", name: "CodeLume" },
  { domain: "leadmappo.com", name: "LeadMappo" },
];

const HeroStack = () => (
  <div className="relative h-[320px] sm:h-[420px] lg:h-[500px]" aria-hidden="true">
    {STACK.map((s, i) => (
      <div
        key={s.domain}
        className="hero-card absolute"
        style={{ top: `${i * 14}%`, left: `${[2, 22, 10][i]}%`, width: "78%", zIndex: i, transform: `rotate(${[-4, 3, -1][i]}deg)` }}
      >
        <div className="flex items-center gap-1.5 px-3 h-7 bg-black/70 border-b border-white/10">
          <i className="dot bg-zinc-600" /><i className="dot bg-zinc-600" /><i className="dot bg-zinc-600" />
          <span className="ml-2 font-mono text-[10px] text-zinc-400 truncate">{s.domain}</span>
        </div>
        <div className="aspect-[16/10] overflow-hidden"><Shot domain={s.domain} name={s.name} eager={i === 2} /></div>
      </div>
    ))}
  </div>
);

export const Hero = () => (
  <section id="top" data-testid="hero-section" className="relative pt-32 md:pt-40 pb-20">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-7">
        <h1 data-testid="hero-title" className="font-display text-4xl sm:text-5xl lg:text-[4.2rem] leading-[1.02] tracking-[-0.03em]">
          Asha WebTech IT Solutions: websites, apps and <span className="grad-text">digital marketing</span>
        </h1>
        <p className="mt-8 max-w-xl text-zinc-300 text-base md:text-lg leading-relaxed">
          Asha WebTech IT Solutions Pvt Ltd, led by founder Chandrabhan Singh Dhakad, is a web and app development company in
          Bhopal, India. We run {WEBSITES.length} websites of our own, have published 13 Android apps and 3 Chrome extensions, and
          have delivered {STATS_NOW.projects}+ projects for {STATS_NOW.clients}+ clients in India, Australia, the UK and North America.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a data-testid="hero-cta-websites" href="#websites" className="btn-grad">See all {WEBSITES.length} websites <ArrowDownRight size={18} aria-hidden="true" /></a>
          <a data-testid="hero-cta-contact" href="#contact" className="btn-ghost">Start a project <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="lg:col-span-5 relative">
        <HeroStack />
      </div>
    </div>
  </section>
);
