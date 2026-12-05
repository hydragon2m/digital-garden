"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { socialLinks } from "../portfolio";
import { useLanguage } from "../app/LanguageContext";

export default function Hero() {
  const { content, t } = useLanguage();
  const { profile, impact } = content;

  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pb-28 md:pt-28">
      <div className="flex items-center gap-4">
        <Image
          src="/avatar.png"
          alt={profile.name}
          width={56}
          height={56}
          priority
          className="h-14 w-14 rounded-full border border-line object-cover"
        />
        <div>
          <h1 className="text-base font-semibold text-fg">{profile.name}</h1>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{profile.role}</p>
        </div>
      </div>

      <p className="mt-10 max-w-3xl text-3xl font-semibold leading-[1.15] tracking-tight text-fg text-balance md:text-5xl">
        {profile.headline}
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{profile.summary}</p>

      <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
        <li className="flex items-center gap-1.5">
          <MapPin size={14} aria-hidden /> {profile.location}
        </li>
        <li>{profile.experienceLabel}</li>
        <li className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </li>
      </ul>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={`mailto:${socialLinks.email}`}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          <Mail size={16} aria-hidden /> {t("emailMe")}
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line px-5 text-sm font-medium text-fg transition-colors hover:bg-surface"
        >
          LinkedIn <ArrowUpRight size={14} aria-hidden />
        </a>
        <a
          href={socialLinks.gitlab}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line px-5 text-sm font-medium text-fg transition-colors hover:bg-surface"
        >
          GitLab <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
        {impact.map((item) => (
          <div key={item.label} className="bg-bg p-5">
            <dt className="sr-only">{item.label}</dt>
            <dd className="text-lg font-semibold tracking-tight text-fg md:text-xl">{item.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-muted">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
