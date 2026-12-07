"use client";

import React from "react";
import { useLanguage } from "../app/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 flex items-center justify-between border-t border-line pt-6 text-xs text-subtle">
      <p>
        © {new Date().getFullYear()} {t("footer")}
      </p>
      <a href="#top" className="font-mono transition-colors hover:text-fg">
        ↑ top
      </a>
    </footer>
  );
}
