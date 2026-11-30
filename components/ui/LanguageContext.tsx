"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "fr" | "en" | "es" | "de";

const VALID_LANGS: Lang[] = ["fr", "en", "es", "de"];

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "fr",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "fr";
    const saved = localStorage.getItem("pf-lang");
    if (VALID_LANGS.includes(saved as Lang)) return saved as Lang;
    const browser = navigator.language.slice(0, 2).toLowerCase();
    return VALID_LANGS.includes(browser as Lang) ? (browser as Lang) : "fr";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("pf-lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
