"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

export default function Work() {
  const { content, t } = useLanguage();

  return (
    <Section id="work" title={t("sectionWork")}>
      <div className="group/list space-y-2">
        {content.projects.map((p) => (
          <article
            key={p.name}
            className="interactive-card group -mx-4 p-4 lg:group-hover/list:opacity-55 lg:hover:!opacity-100"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
                {p.repo ? (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    {p.name}
                    <ArrowUpRight
                      size={15}
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  p.name
                )}
              </h3>

              <div className="flex items-center gap-4 text-xs">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-subtle transition-colors hover:text-accent"
                  >
                    {t("repo")} <ArrowUpRight size={12} aria-hidden />
                  </a>
                )}
                {p.docs && (
                  <a
                    href={p.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-subtle transition-colors hover:text-accent"
                  >
                    {t("docs")} <ArrowUpRight size={12} aria-hidden />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>

            <ul className="mt-3 space-y-1.5">
              {p.points.map((pt) => (
                <li key={pt} className="relative pl-4 text-sm leading-relaxed text-fg/80">
                  <span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-subtle" aria-hidden />
                  {pt}
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-pill-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-pill-fg"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
