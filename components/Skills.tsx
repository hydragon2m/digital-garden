"use client";

import React from "react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Skills() {
  const { content, t } = useLanguage();

  return (
    <Section id="skills" title={t("sectionSkills")}>
      <dl className="divide-y divide-line border-y border-line">
        {content.skills.map((g) => (
          <div key={g.group} className="grid gap-1.5 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-fg">{g.group}</dt>
            <dd className="text-sm leading-relaxed text-muted">{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">{t("sectionEducation")}</h3>
        {content.education.map((e) => (
          <div key={e.school} className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-sm text-fg">
              {e.degree} <span className="text-muted">· {e.school}</span>
            </p>
            <p className="font-mono text-xs text-subtle">{e.period}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
