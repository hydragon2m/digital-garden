"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { localizedPortfolio, uiTranslations, type Language, type LocalizedPortfolioContent, type UiKey } from "../portfolio";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: UiKey) => string;
  content: LocalizedPortfolioContent;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("vi");

  // Restore the saved preference after hydration (server always renders "vi").
  useEffect(() => {
    const saved = localStorage.getItem("language");
    if (saved === "en") {
      const id = setTimeout(() => setLanguage("en"), 0);
      return () => clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const next: Language = language === "vi" ? "en" : "vi";
    setLanguage(next);
    localStorage.setItem("language", next);
  };

  const t = (key: UiKey) => uiTranslations[language][key];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, content: localizedPortfolio[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
