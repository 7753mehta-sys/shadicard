"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FloatingButterfly,
  PearlJhumka,
  SatinBowSVG,
  SoftPetalRain,
  SparkleField,
  TinyGaneshaIcon,
} from "./PastelOrnaments";

interface SilkOpeningCurtainProps {
  visible: boolean;
  onUnlockStart: () => void;
  onComplete: () => void;
}

export function SilkOpeningCurtain({
  visible,
  onUnlockStart,
  onComplete,
}: SilkOpeningCurtainProps) {
  const [stage, setStage] = useState<"closed" | "untying" | "rising">("closed");
  const [dragY, setDragY] = useState(0);
  const startYRef = useRef<number | null>(null);

  const triggerOpen = () => {
    if (stage !== "closed") return;
    onUnlockStart();
    setStage("untying");
    window.setTimeout(() => {
      setStage("rising");
    }, 640);
    window.setTimeout(() => {
      onComplete();
    }, 1900);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (stage !== "closed") return;
    startYRef.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (startYRef.current === null || stage !== "closed") return;
    const delta = Math.max(0, Math.min(120, e.clientY - startYRef.current));
    setDragY(delta);
    if (delta >= 50) {
      startYRef.current = null;
      triggerOpen();
    }
  };

  const handlePointerUp = () => {
    if (stage !== "closed") return;
    startYRef.current = null;
    if (dragY > 16) {
      triggerOpen();
    } else {
      setDragY(0);
    }
  };

  const { data } = useLanguage();
  const { couple, invocation, weddingDate, assets } = data;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="silk-curtain-overlay"
          initial={{ y: 0, opacity: 1 }}
          animate={stage === "rising" ? { y: "-108%" } : { y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 flex flex-col items-center justify-center overflow-hidden bg-[#ddd2ef] sm:border-x sm:border-[#d5b47c]/55 sm:shadow-[0_0_90px_rgba(74,22,56,0.32)]"
        >
          {/* Embroidered lilac silk floral & twin-peacock artwork */}
          <motion.img
            src={assets.silkCurtainBg}
            alt="Embroidered pastel silk wedding cover"
            initial={{ scale: 1.06 }}
            animate={{ scale: stage === "rising" ? 1.12 : 1.0 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 44%, rgba(246,240,252,0.56) 0%, rgba(223,210,240,0.22) 55%, rgba(190,168,220,0.18) 100%)",
            }}
          />

          <div className="pointer-events-none absolute inset-0 silk-sheen opacity-75" />
          <SparkleField count={18} seed={9} color="#f5e3ba" />
          <SoftPetalRain count={14} seed={3} />

          {/* Floating Twin Butterflies */}
          <FloatingButterfly className="absolute top-[16%] left-[8%] sm:left-[18%]" color="#d8a2c4" size={26} delay={0.1} />
          <FloatingButterfly className="absolute top-[20%] right-[10%] sm:right-[18%]" color="#b998d6" size={24} delay={1.3} />

          {/* Top Ganesha + Couple Names */}
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={
              stage !== "closed"
                ? { opacity: 0, y: -28, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 -mt-36 sm:-mt-44"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <TinyGaneshaIcon color="#5d2350" size={40} className="mb-1.5" />
            </motion.div>

            <p
              className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#6d385c] font-medium"
              style={{ fontFamily: "var(--active-ui)" }}
            >
              {invocation.subtitle}
            </p>

            <h1 className="mt-1.5 text-4xl sm:text-[42px] leading-[1.14] text-[#4d1e42] drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] flex flex-col items-center justify-center gap-0.5">
              <span
                className="font-medium tracking-tight"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {couple.brideFirst}
              </span>
              <span
                className="text-2xl sm:text-3xl text-[#8e2466] italic leading-none"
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
            </h1>

            <p
              className="mt-2.5 text-xs sm:text-sm text-[#5f3553] tracking-[0.1em] uppercase bg-white/45 backdrop-blur-[3px] px-4 py-1 rounded-full border border-white/60"
              style={{ fontFamily: "var(--active-ui)" }}
            >
              {weddingDate.displayDate} • {weddingDate.displayCity}
            </p>
          </motion.div>

          {/* Golden Sparkle Burst when bow unties! */}
          {stage === "untying" && (
            <div className="pointer-events-none absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const dist = 70 + (i % 3) * 35;
                return (
                  <span
                    key={i}
                    className="absolute w-2.5 h-2.5 rounded-full bg-[#fff4d6]"
                    style={
                      {
                        boxShadow: "0 0 10px #e8c375",
                        animation: "confettiPop 0.85s ease-out forwards",
                        "--cx": `${Math.cos(angle) * dist}px`,
                        "--cy": `${Math.sin(angle) * dist}px`,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </div>
          )}

          {/* Horizontal Satin Ribbon Band + Animated Bow + Draped Pearl Strands */}
          <motion.div
            animate={
              stage !== "closed"
                ? { opacity: 0, scale: 1.12, y: 42 }
                : { opacity: 1, scale: 1, y: dragY * 0.45 }
            }
            transition={{ duration: stage === "closed" ? 0.08 : 0.65, ease: "easeInOut" }}
            className="absolute inset-x-0 top-[47%] -translate-y-1/2 z-20 flex flex-col items-center"
          >
            <div
              className="w-full h-5 sm:h-6 shadow-[0_6px_18px_rgba(95,21,67,0.28)] relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, #dc93c0 0%, #ad4182 32%, #8e2365 72%, #c977aa 100%)",
              }}
            >
              <div className="absolute inset-0 silk-sheen opacity-65" />
              <div className="absolute inset-x-0 top-[2px] h-px bg-white/50" />
              <div className="absolute inset-x-0 bottom-[2px] h-px bg-[#530c39]/40" />
            </div>

            {/* Draped twin pearl garlands */}
            <svg
              viewBox="0 0 600 90"
              fill="none"
              className="pointer-events-none w-full max-w-xl h-20 -mt-3 opacity-95"
              aria-hidden="true"
            >
              <path
                d="M0 12Q150 78 300 18Q450 78 600 12"
                stroke="#fff9fd"
                strokeWidth="5"
                strokeDasharray="1 10"
                strokeLinecap="round"
                className="drop-shadow-[0_2px_3px_rgba(90,24,65,0.25)]"
              />
              <path
                d="M0 24Q150 88 300 22Q450 88 600 24"
                stroke="#f5e6f2"
                strokeWidth="3.5"
                strokeDasharray="1 9"
                strokeLinecap="round"
              />
            </svg>

            {/* Interactive Breathing Bow & Pullable Pearl Tassel */}
            <button
              type="button"
              onClick={triggerOpen}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Pull the pearls to open the wedding invitation"
              className="group relative -mt-36 sm:-mt-40 flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none touch-none select-none"
            >
              <motion.div
                animate={{ scale: [1, 1.035, 1] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <SatinBowSVG
                  width={220}
                  className="sm:w-[250px] transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>

              {/* Soft pulsing halo around pullable jhumka */}
              <div
                className="relative -mt-20 transition-transform duration-150"
                style={{ transform: `translateY(${dragY * 0.45}px)` }}
              >
                <span className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white/45 blur-md animate-pulse" />
                <PearlJhumka scale={1.2} />
              </div>
            </button>

            <div className="mt-4 flex flex-col items-center text-[#5d264d] animate-pearl-hint pointer-events-none">
              <span
                className="text-lg sm:text-xl italic font-medium bg-white/50 backdrop-blur-sm px-5 py-1 rounded-full border border-white/70 shadow-sm"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {invocation.pullHint}
              </span>
              <ChevronDown className="w-4 h-4 mt-1 text-[#8e2466]" />
            </div>
          </motion.div>

          {/* Scalloped Pearl-Gold Lace Hem at the bottom of the rising curtain */}
          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-11 z-20"
            style={{
              background:
                "repeating-radial-gradient(circle at 20px 0px, transparent 0, transparent 10px, rgba(245,228,194,0.92) 11px, rgba(198,159,89,0.78) 13px, transparent 14px)",
            }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={triggerOpen}
            className="absolute bottom-5 right-5 z-30 rounded-full bg-white/80 hover:bg-white text-[#5d2350] text-xs font-medium tracking-wide px-4 py-2 border border-[#c69f59]/50 shadow-md backdrop-blur-sm transition-all hover:scale-105 cursor-pointer"
          >
            {invocation.skipLabel}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
