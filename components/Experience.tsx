"use client";

import React from "react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Experience() {
  const { content, t } = useLanguage();

  return (
    <Section id="experience" index="02" title={t("sectionExperience")}>
      <ol className="space-y-14">
        {content.experience.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <p className="shrink-0 font-mono text-xs text-subtle">{job.period}</p>
            </div>
            <p className="mt-1 text-sm text-muted">{job.context}</p>
            <ul className="mt-5 space-y-2.5">
              {job.highlights.map((h) => (
                <li key={h} className="relative pl-5 text-[15px] leading-relaxed text-fg/85">
                  <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-xs leading-relaxed text-subtle">{job.stack.join("  ·  ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
