"use client";

import React from "react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Skills() {
  const { content, t } = useLanguage();

  return (
    <Section id="skills" index="05" title={t("sectionSkills")}>
      <dl className="divide-y divide-line border-y border-line">
        {content.skills.map((g) => (
          <div key={g.group} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-fg">{g.group}</dt>
            <dd className="text-sm leading-relaxed text-muted">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.18em] text-subtle">{t("sectionEducation")}</h3>
      {content.education.map((e) => (
        <div key={e.school} className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-[15px] text-fg">
            {e.degree} <span className="text-muted">· {e.school}</span>
          </p>
          <p className="font-mono text-xs text-subtle">{e.period}</p>
        </div>
      ))}
    </Section>
  );
}
