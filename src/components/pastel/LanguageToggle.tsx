"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="pointer-events-none fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-3.5 flex justify-end z-[65]">
      <div
        role="group"
        aria-label="Language switch"
        className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-white/88 backdrop-blur-md border border-[#d5b47c]/65 shadow-[0_8px_22px_rgba(74,22,56,0.16)]"
      >
        {(
          [
            { code: "en", label: "EN" },
            { code: "hi", label: "हिंदी" },
          ] as const
        ).map((opt) => {
          const active = lang === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code)}
              aria-pressed={active}
              className={`relative px-3.5 py-1 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                active ? "text-white" : "text-[#5d2350] hover:text-[#8e2466]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeLangPill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full -z-0"
                  style={{
                    background:
                      "linear-gradient(120deg, #6e154c 0%, #9b2c6f 55%, #7c1c57 100%)",
                  }}
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
