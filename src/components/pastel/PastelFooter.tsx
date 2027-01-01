"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
  FloatingButterfly,
  SatinBowSVG,
  SparkleField,
} from "./PastelOrnaments";

export function PastelFooter({ onReplay }: { onReplay: () => void }) {
  const { data } = useLanguage();
  const { couple, footer, assets } = data;

  return (
    <footer className="relative min-h-[430px] flex flex-col items-center justify-center overflow-hidden text-center px-5 pt-10 pb-24 bg-[#e8def4]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assets.silkCurtainBg}
        alt="Floral and peacock wedding footer"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-full object-cover object-bottom opacity-85"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #e8def4 0%, rgba(232,222,244,0.72) 45%, rgba(226,214,242,0.18) 100%)",
        }}
      />

      <SparkleField count={10} seed={115} color="#f5e3ba" />
      <FloatingButterfly className="absolute top-16 left-8 sm:left-24" color="#d8a2c4" size={22} delay={0.4} />
      <FloatingButterfly className="absolute top-20 right-8 sm:right-24" color="#b697d6" size={20} delay={1.8} />

      <div className="relative z-10 flex flex-col items-center -mt-12">
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <SatinBowSVG width={96} className="mb-3 opacity-92" />
        </motion.div>

        <p
          className="text-lg italic text-[#5e2a4e]"
          style={{ fontFamily: "var(--active-editorial)" }}
        >
          {footer.closingLine}
        </p>

        <h3 className="mt-1.5 text-3xl sm:text-4xl text-[#4a1e3e] flex flex-col items-center justify-center gap-0.5 leading-tight">
          <span style={{ fontFamily: "var(--active-editorial)" }}>
            {couple.brideFirst}
          </span>
          <span
            className="text-2xl text-[#8e2466] leading-none"
            style={{ fontFamily: "var(--active-script)" }}
          >
            {couple.connector}
          </span>
          <span
            className="text-[1.08em] plum-gold-shimmer px-1"
            style={{ fontFamily: "var(--active-script)" }}
          >
            {couple.groomFirst}
          </span>
        </h3>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onReplay}
          className="mt-5 text-xs font-medium text-[#5d2350] underline underline-offset-4 decoration-[#c69f59] hover:text-[#8e2466] transition-colors cursor-pointer bg-white/65 px-5 py-2 rounded-full backdrop-blur-xs shadow-xs"
        >
          {footer.replayLabel}
        </motion.button>
      </div>
    </footer>
  );
}
