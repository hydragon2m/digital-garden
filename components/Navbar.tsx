"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "../app/LanguageContext";

const links = [
  { href: "#experience", key: "navExperience" },
  { href: "#work", key: "navWork" },
  { href: "#architecture", key: "navArchitecture" },
  { href: "#skills", key: "navSkills" },
  { href: "#contact", key: "navContact" },
] as const;

export default function Navbar() {
  const { t, language, toggleLanguage, content } = useLanguage();
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDark(document.documentElement.classList.contains("dark")), 0);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="text-sm font-semibold tracking-tight text-fg">
          {content.profile.name}
        </a>

        <div className="flex items-center gap-1">
          <ul className="mr-3 hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
                  {t(l.key)}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t("languageToggle")}
            title={t("languageToggle")}
            className="h-9 rounded-md px-2.5 font-mono text-xs uppercase text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            {language === "vi" ? "EN" : "VI"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("themeToggle")}
            title={t("themeToggle")}
            className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
