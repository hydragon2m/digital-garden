"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Work() {
  const { content, t } = useLanguage();

  return (
    <Section id="work" index="03" title={t("sectionWork")}>
      <div className="space-y-16">
        {content.projects.map((p) => (
          <article key={p.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-2xl font-semibold tracking-tight text-fg">{p.name}</h3>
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
            <p className="mt-3 text-base leading-relaxed text-muted">{p.summary}</p>

            <div className="mt-8 grid gap-8 rounded-lg border border-line bg-surface p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{t("problem")}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-fg/85">{p.problem}</p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{t("decisions")}</p>
                <ul className="mt-3 space-y-2.5">
                  {p.decisions.map((d) => (
                    <li key={d} className="relative pl-5 text-[15px] leading-relaxed text-fg/85">
                      <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 font-mono text-xs text-subtle">{p.stack.join("  ·  ")}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
