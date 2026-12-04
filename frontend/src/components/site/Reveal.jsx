export const Reveal = ({ children, className = "" }) => <div className={className}>{children}</div>;

export const SectionHead = ({ kicker, title, note, id }) => (
  <div className="mb-12 md:mb-14 grid md:grid-cols-12 gap-6 items-end">
    <div className="md:col-span-8">
      {kicker && <p className="text-sm font-medium text-[var(--c-amber)] mb-3">{kicker}</p>}
      <h2 data-testid={`${id}-title`} className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight">
        {title}
      </h2>
    </div>
    {note && <p className="md:col-span-4 text-zinc-400 text-sm md:text-base leading-relaxed">{note}</p>}
  </div>
);
