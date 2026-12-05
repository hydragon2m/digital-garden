"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Work() {
  const { content, t } = useLanguage();

  return (
    <Section id="work" index="02" title={t("sectionWork")}>
      <div className="space-y-12">
        {content.projects.map((p) => (
          <article key={p.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-lg font-semibold tracking-tight text-fg">{p.name}</h3>
              <div className="flex gap-4">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                  >
                    {t("repo")} <ArrowUpRight size={14} aria-hidden />
                  </a>
                )}
                {p.docs && (
                  <a
                    href={p.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                  >
                    {t("docs")} <ArrowUpRight size={14} aria-hidden />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-4 space-y-2">
              {p.points.map((pt) => (
                <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-fg/85">
                  <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" aria-hidden />
                  {pt}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-subtle">{p.stack.join("  ·  ")}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
