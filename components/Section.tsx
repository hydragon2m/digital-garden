import React from "react";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** Right-column section with a sticky mobile eyebrow and clean desktop spacing. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mb-20 scroll-mt-16 last:mb-0 lg:mb-28 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-bg/80 px-6 py-3 backdrop-blur-md lg:static lg:mx-0 lg:mb-6 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-subtle">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
