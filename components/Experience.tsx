"use client";

import React from "react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Experience() {
  const { content, t } = useLanguage();

  return (
    <Section id="experience" title={t("sectionExperience")}>
      <ol className="group/list space-y-2">
        {content.experience.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            className="interactive-card group -mx-4 p-4 sm:grid sm:grid-cols-[128px_1fr] sm:gap-6 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
          >
            <p className="mt-0.5 font-mono text-xs uppercase tracking-wide text-subtle">{job.period}</p>

            <div className="mt-2 sm:mt-0">
              <h3 className="text-[15px] font-semibold leading-snug text-fg transition-colors group-hover:text-accent">
                {job.role} <span className="font-normal text-muted">· {job.company}</span>
              </h3>
              <p className="mt-1 text-sm text-muted">{job.context}</p>

              <ul className="mt-3 space-y-1.5">
                {job.highlights.map((h) => (
                  <li key={h} className="relative pl-4 text-sm leading-relaxed text-fg/80">
                    <span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-subtle" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-pill-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-pill-fg"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
