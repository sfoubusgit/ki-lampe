"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "de";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // German-first: the server renders German (what Google indexes; <html lang="de">).
  // English only via an explicit choice: ?lang=en in the URL or the saved toggle.
  // No browser-language auto-switch: Googlebot reports an English browser and
  // would otherwise index the English text on the German pages.
  const [language, setLanguageState] = useState<Language>("de");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let initialLanguage: Language = "de";
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem("language");
      if (param === "en" || param === "de") {
        initialLanguage = param;
        localStorage.setItem("language", param);
      } else if (saved === "en" || saved === "de") {
        initialLanguage = saved;
      }
    } catch {
      // storage blocked: stay German
    }
    setLanguageState(initialLanguage);
  }, []);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    if (typeof window !== "undefined") {
      localStorage.setItem("language", newLanguage);
    }
  };

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "de" : "en";
    setLanguage(newLanguage);
  };

  // Always provide context value, even before mounting
  const contextValue: LanguageContextType = {
    language: mounted ? language : "de",
    toggleLanguage,
    setLanguage,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
