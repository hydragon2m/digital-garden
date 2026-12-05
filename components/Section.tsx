import React from "react";

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}

/** Two-column section: sticky mono label on the left, content on the right. */
export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-20 md:grid-cols-[200px_1fr] md:gap-12 md:py-28">
        <h2 className="self-start font-mono text-xs uppercase tracking-[0.18em] text-subtle md:sticky md:top-24">
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-line">/</span>
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
