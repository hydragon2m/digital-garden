"use client";

import React from "react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Principles() {
  const { content, t } = useLanguage();

  return (
    <Section id="about" index="01" title={t("sectionAbout")}>
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {content.principles.map((p, i) => (
          <div key={p.title}>
            <p className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-fg">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
