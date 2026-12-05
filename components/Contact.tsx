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
    <Section id="contact" index="06" title={t("sectionContact")}>
      <p className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-fg text-balance md:text-4xl">
        {t("contactHeadline")}
      </p>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{t("contactBody")}</p>

      <div className="mt-10 flex flex-wrap items-stretch gap-3">
        <a
          href={`mailto:${socialLinks.email}`}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          <Mail size={16} aria-hidden /> {socialLinks.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-4 text-sm text-muted transition-colors hover:bg-surface hover:text-fg"
        >
          {copied ? <Check size={15} className="text-accent" aria-hidden /> : <Copy size={15} aria-hidden />}
          <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
        </button>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
            >
              {l.label}
              {l.href.startsWith("http") && <ArrowUpRight size={14} aria-hidden />}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
