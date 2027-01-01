"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FloatingButterfly,
  SoftPetalRain,
  SparkleField,
  TinyGaneshaIcon,
} from "./PastelOrnaments";

export function HeroMandapVista() {
  const { data } = useLanguage();
  const { invocation, couple, weddingDate, assets } = data;
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-between overflow-hidden bg-[#eae1f5]"
    >
      {/* Full-bleed dreamy pastel hillside mandap with continuous scroll parallax */}
      <motion.img
        src={assets.heroMandapVista}
        alt="Floral wedding mandap overlooking the hills"
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom will-change-transform"
      />

      {/* Shimmering diagonal sunlit golden god-rays */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="animate-godray absolute -top-24 left-[10%] w-48 h-[95vh] blur-2xl"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,244,210,0.65) 0%, rgba(255,228,195,0.22) 55%, transparent 100%)",
          }}
        />
        <div
          className="animate-godray absolute -top-24 right-[15%] w-40 h-[90vh] blur-2xl"
          style={{
            animationDelay: "2.4s",
            background:
              "linear-gradient(180deg, rgba(255,244,210,0.55) 0%, rgba(240,210,240,0.2) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Soft top sky wash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(242,235,250,0.88) 0%, rgba(236,227,248,0.48) 55%, transparent 100%)",
        }}
      />

      {/* Gliding doves across the upper pastel sky */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[31%] flex justify-center gap-12 sm:gap-24 opacity-80"
        aria-hidden="true"
      >
        {[0, 1.5, 3.0, 2.2].map((delay, i) => (
          <svg
            key={i}
            width={i % 2 === 0 ? 30 : 22}
            height="14"
            viewBox="0 0 32 16"
            fill="none"
            className="animate-bird"
            style={{ animationDelay: `${delay}s`, marginTop: (i % 3) * 14 }}
          >
            <path
              d="M2 10Q10 2 16 10Q22 2 30 10"
              stroke="#7e6682"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>

      <SparkleField count={12} seed={21} color="#fff4d4" />
      <SoftPetalRain count={14} seed={19} />
      <FloatingButterfly className="absolute top-[42%] left-[8%]" color="#f0bfd5" size={24} delay={0.7} />
      <FloatingButterfly className="absolute top-[48%] right-[10%]" color="#c9a8e0" size={22} delay={2.1} />

      {/* Centered Invocation & Couple Names with Scroll Fade */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex flex-col items-center text-center pt-14 sm:pt-16 px-5"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="animate-float"
        >
          <TinyGaneshaIcon color="#5f2751" size={42} className="mb-1.5" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#6d385c] mb-2"
          style={{ fontFamily: "var(--active-ui)" }}
        >
          {invocation.topMantra}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-[42px] leading-[1.14] text-[#4c1e41] drop-shadow-[0_2px_14px_rgba(255,255,255,0.92)] flex flex-col items-center justify-center gap-0.5"
        >
          <span
            className="font-medium tracking-tight"
            style={{ fontFamily: "var(--active-editorial)" }}
          >
            {couple.brideFirst}
          </span>
          <span
            className="text-2xl sm:text-3xl italic text-[#8e2466] leading-none"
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
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.7 }}
          className="mt-3 text-xs sm:text-sm uppercase tracking-[0.12em] text-[#5f3553] font-medium bg-white/50 backdrop-blur-xs px-5 py-1.5 rounded-full border border-white/70 shadow-xs"
          style={{ fontFamily: "var(--active-ui)" }}
        >
          {weddingDate.displayDate} • {weddingDate.displayCity}
        </motion.p>
      </motion.div>

      {/* Bottom Floating Invitation Scroll Pill */}
      <motion.a
        href="#invitation"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.9 },
          y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative z-10 mb-7 inline-flex items-center gap-2 rounded-full bg-white/88 hover:bg-white text-[#5d2350] text-xs sm:text-sm font-medium px-6 py-2.5 border border-[#c69f59]/55 shadow-[0_12px_30px_rgba(90,24,65,0.2)] backdrop-blur-md transition-colors"
      >
        <span style={{ fontFamily: "var(--active-editorial)" }} className="text-base italic">
          {invocation.openInviteButton}
        </span>
        <ChevronDown className="w-4 h-4 text-[#8e2466]" />
      </motion.a>
    </section>
  );
}
