interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  subtitle: string;
  metaLine?: string;
}

export function PageHeader({ sectionLabel, title, subtitle, metaLine }: PageHeaderProps) {
  return (
    <section className="border-b border-[#0F1F3D]/10 bg-[#0F1F3D] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <p className="text-xs font-medium tracking-widest text-[#EBD4AA] uppercase">
          {sectionLabel}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
          {subtitle}
        </p>
        {metaLine && (
          <p className="mt-6 border-t border-white/15 pt-4 font-mono text-xs text-[#EBD4AA]/90 tabular-nums">
            {metaLine}
          </p>
        )}
      </div>
    </section>
  );
}
