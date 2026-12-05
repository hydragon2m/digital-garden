"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { socialLinks } from "../portfolio";
import { useLanguage } from "../app/LanguageContext";

export default function Hero() {
  const { content, t } = useLanguage();
  const { profile } = content;

  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-14 md:pb-24 md:pt-24">
      <div className="flex items-center gap-4">
        <Image
          src="/avatar.png"
          alt={profile.name}
          width={64}
          height={64}
          priority
          className="h-16 w-16 rounded-full border border-line object-cover"
        />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">{profile.name}</h1>
          <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">{profile.role}</p>
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{profile.bio}</p>

      <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-subtle">
        <li className="flex items-center gap-1.5">
          <MapPin size={14} aria-hidden /> {profile.location}
        </li>
        <li>{profile.experienceLabel}</li>
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${socialLinks.email}`}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-fg px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          <Mail size={15} aria-hidden /> {t("emailMe")}
        </a>
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-md border border-line px-4 text-sm font-medium text-fg transition-colors hover:bg-surface"
        >
          LinkedIn <ArrowUpRight size={14} aria-hidden />
        </a>
        <a
          href={socialLinks.gitlab}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-md border border-line px-4 text-sm font-medium text-fg transition-colors hover:bg-surface"
        >
          GitLab <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </section>
  );
}
