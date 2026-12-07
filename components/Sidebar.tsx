"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Moon, Sun } from "lucide-react";
import { socialLinks } from "../portfolio";
import { useLanguage } from "../app/LanguageContext";

const navItems = [
  { id: "experience", key: "navExperience" },
  { id: "work", key: "navWork" },
  { id: "architecture", key: "navArchitecture" },
  { id: "skills", key: "navSkills" },
  { id: "contact", key: "navContact" },
] as const;

export default function Sidebar() {
  const { content, t, language, toggleLanguage } = useLanguage();
  const { profile } = content;
  const [dark, setDark] = useState(true);
  const [activeId, setActiveId] = useState<string>("experience");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDark(document.documentElement.classList.contains("dark")), 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) setActiveId("contact");
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${socialLinks.email}`;
    }
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[42%] lg:max-w-[400px] lg:shrink-0 lg:flex-col lg:justify-between lg:py-24">
      <div>
        {/* Mobile utility row */}
        <div className="mb-10 flex items-center justify-between border-b border-line pb-4 lg:hidden">
          <span className="font-mono text-xs text-subtle">{profile.location}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t("languageToggle")}
              className="h-8 rounded-md px-2.5 font-mono text-xs uppercase text-muted transition-colors hover:bg-surface hover:text-fg"
            >
              {language === "vi" ? "EN" : "VI"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t("themeToggle")}
              className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>

        {/* Identity */}
        <div className="flex items-center gap-4">
          <Image
            src="/avatar.png"
            alt={profile.name}
            width={60}
            height={60}
            priority
            className="h-14 w-14 rounded-full border border-line object-cover shadow-sm"
          />
          <div>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-fg sm:text-4xl">
              <a href="#top" className="hover:opacity-90">
                {profile.name}
              </a>
            </h1>
            <p className="mt-1 text-sm font-medium text-accent">{profile.role}</p>
          </div>
        </div>

        <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">{profile.bio}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={12} aria-hidden /> {profile.location}
          </span>
          <span>·</span>
          <span>{profile.experienceLabel}</span>
        </div>

        {/* Desktop scroll-spy navigation */}
        <nav aria-label="In-page navigation" className="mt-14 hidden lg:block">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex items-center py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive ? "text-fg" : "text-subtle hover:text-fg"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`mr-4 inline-block h-px transition-all duration-200 ${
                        isActive
                          ? "w-14 bg-accent"
                          : "w-7 bg-subtle/50 group-hover:w-12 group-hover:bg-fg"
                      }`}
                    />
                    {t(item.key)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom links + desktop theme/lang controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 lg:mt-0 lg:flex-nowrap">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <a
              href={`mailto:${socialLinks.email}`}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
            >
              <Mail size={14} aria-hidden /> {t("emailMe")}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? t("copied") : `${t("copy")} ${socialLinks.email}`}
              title={copied ? t("copied") : `${t("copy")} ${socialLinks.email}`}
              className="grid h-6 w-6 place-items-center rounded text-subtle transition-colors hover:bg-surface hover:text-fg"
            >
              {copied ? <Check size={13} className="text-accent" aria-hidden /> : <Copy size={13} aria-hidden />}
            </button>
          </span>
          <span className="text-line" aria-hidden>
            /
          </span>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-muted transition-colors hover:text-fg"
          >
            LinkedIn <ArrowUpRight size={13} aria-hidden />
          </a>
          <a
            href={socialLinks.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-muted transition-colors hover:text-fg"
          >
            GitLab <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t("languageToggle")}
            title={t("languageToggle")}
            className="h-8 rounded-md px-2 font-mono text-xs uppercase text-subtle transition-colors hover:bg-surface hover:text-fg"
          >
            {language === "vi" ? "EN" : "VI"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("themeToggle")}
            title={t("themeToggle")}
            className="grid h-8 w-8 place-items-center rounded-md text-subtle transition-colors hover:bg-surface hover:text-fg"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </header>
  );
}
