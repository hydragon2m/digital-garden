"use client";

import React from "react";
import { useLanguage } from "../app/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-xs text-subtle sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} — {t("footer")}</p>
        <a href="#top" className="font-mono transition-colors hover:text-fg">
          ↑ top
        </a>
      </div>
    </footer>
  );
}
