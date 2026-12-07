"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import Section from "./Section";
import { socialLinks } from "../portfolio";
import { useLanguage } from "../app/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${socialLinks.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "GitLab", href: socialLinks.gitlab },
    { label: socialLinks.phone, href: `tel:${socialLinks.phone.replace(/\s/g, "")}` },
  ];

  return (
    <Section id="contact" title={t("sectionContact")}>
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-sm leading-relaxed text-muted">{t("contactText")}</p>

        <div className="mt-5 flex flex-wrap items-stretch gap-2.5">
          <a
            href={`mailto:${socialLinks.email}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            <Mail size={15} aria-hidden /> {socialLinks.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-3.5 text-sm text-muted transition-colors hover:bg-bg hover:text-fg"
          >
            {copied ? <Check size={14} className="text-accent" aria-hidden /> : <Copy size={14} aria-hidden />}
            <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
          </button>
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
              >
                {l.label}
                {l.href.startsWith("http") && <ArrowUpRight size={13} aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
