"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { weddingDataByLang, type Lang, type WeddingData } from "@/data/weddingData";
import { toDevanagariDigits } from "@/lib/romanToDevanagari";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  data: WeddingData;
  formatDigits: (value: number | string, padLength?: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("wedding-lang");
      if (saved === "hi" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    try {
      window.localStorage.setItem("wedding-lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "en" ? "hi" : "en"));
  const formatDigits = (value: number | string, padLength = 0) => {
    const padded = String(value).padStart(padLength, "0");
    return lang === "hi" ? toDevanagariDigits(padded) : padded;
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        data: weddingDataByLang[lang],
        formatDigits,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
