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
  const dragYRef = useRef(0);
  const didDragOpenRef = useRef(false);

  const triggerOpen = () => {
    if (stage !== "closed") return;
    onUnlockStart();
    setStage("untying");
    window.setTimeout(() => {
      setStage("rising");
    }, 560);
    window.setTimeout(() => {
      onComplete();
    }, 1750);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== "closed") return;
    startYRef.current = e.clientY;
    dragYRef.current = 0;
    didDragOpenRef.current = false;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if browser disallows pointer capture
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null || stage !== "closed") return;
    const delta = Math.max(0, Math.min(110, e.clientY - startYRef.current));
    dragYRef.current = delta;
    setDragY(delta);
    if (delta >= 32) {
      startYRef.current = null;
      didDragOpenRef.current = true;
      triggerOpen();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== "closed") return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const moved = dragYRef.current;
    startYRef.current = null;
    dragYRef.current = 0;

    if (didDragOpenRef.current) return;
    // Both a gentle pull AND a simple tap open the curtain reliably!
    if (moved >= 0) {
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
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 flex flex-col items-center justify-between overflow-hidden bg-[#ddd2ef] sm:border-x sm:border-[#d5b47c]/55 sm:shadow-[0_0_90px_rgba(74,22,56,0.32)] pt-14 pb-20"
        >
          {/* Embroidered lilac silk floral & twin-peacock artwork */}
          <motion.img
            src={assets.silkCurtainBg}
            alt="Embroidered pastel silk wedding cover"
            initial={{ scale: 1.05 }}
            animate={{ scale: stage === "rising" ? 1.12 : 1.0 }}
            transition={{ duration: 2.0, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(246,240,252,0.62) 0%, rgba(223,210,240,0.28) 58%, rgba(190,168,220,0.18) 100%)",
            }}
          />

          <div className="pointer-events-none absolute inset-0 silk-sheen opacity-70" />
          <SparkleField count={16} seed={9} color="#f5e3ba" />
          <SoftPetalRain count={12} seed={3} />

          {/* Floating Twin Butterflies */}
          <FloatingButterfly
            className="absolute top-[18%] left-[7%]"
            color="#d8a2c4"
            size={24}
            delay={0.1}
          />
          <FloatingButterfly
            className="absolute top-[22%] right-[8%]"
            color="#b998d6"
            size={22}
            delay={1.3}
          />

          {/* TOP SECTION — Strictly in normal flex flow so it NEVER collides with the ribbon/bow */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={
              stage !== "closed"
                ? { opacity: 0, y: -24, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 w-full mt-2"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <TinyGaneshaIcon color="#5d2350" size={34} className="mb-1" />
            </motion.div>

            <p
              className="text-[11px] uppercase tracking-[0.18em] text-[#6d385c] font-medium"
              style={{ fontFamily: "var(--active-ui)" }}
            >
              {invocation.subtitle}
            </p>

            <h1 className="mt-1.5 text-[34px] leading-[1.12] text-[#4d1e42] drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)] flex flex-col items-center justify-center">
              <span
                className="font-medium tracking-tight"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {couple.brideFirst}
              </span>
              <span
                className="text-2xl text-[#8e2466] italic leading-none my-0.5"
                style={{ fontFamily: "var(--active-script)" }}
              >
                {couple.connector}
              </span>
              <span
                className="text-[1.06em] plum-gold-shimmer px-1"
                style={{ fontFamily: "var(--active-script)" }}
              >
                {couple.groomFirst}
              </span>
            </h1>

            <p
              className="mt-2.5 text-[10.5px] leading-snug text-[#5f3553] tracking-[0.08em] uppercase bg-white/60 backdrop-blur-[3px] px-4 py-1.5 rounded-full border border-white/75 max-w-[330px]"
              style={{ fontFamily: "var(--active-ui)" }}
            >
              {weddingDate.displayDate}
              <br />
              {weddingDate.displayCity}
            </p>
          </motion.div>

          {/* Golden Sparkle Burst when bow unties */}
          {stage === "untying" && (
            <div className="pointer-events-none absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const dist = 70 + (i % 3) * 32;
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

          {/* MIDDLE SECTION — Unified Draggable & Clickable Satin Ribbon + Bow + Pearls + Hint */}
          <motion.div
            animate={
              stage !== "closed"
                ? { opacity: 0, scale: 1.08, y: 40 }
                : { opacity: 1, scale: 1, y: dragY * 0.45 }
            }
            transition={{ duration: stage === "closed" ? 0.08 : 0.6, ease: "easeInOut" }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              startYRef.current = null;
              dragYRef.current = 0;
              setDragY(0);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                triggerOpen();
              }
            }}
            aria-label={invocation.pullHint}
            className="relative z-20 w-full flex flex-col items-center cursor-grab active:cursor-grabbing touch-none select-none py-2 my-auto focus:outline-none"
          >
            {/* Horizontal Satin Ribbon Band */}
            <div
              className="w-full h-5 shadow-[0_6px_16px_rgba(95,21,67,0.28)] relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, #dc93c0 0%, #ad4182 32%, #8e2365 72%, #c977aa 100%)",
              }}
            >
              <div className="absolute inset-0 silk-sheen opacity-65" />
              <div className="absolute inset-x-0 top-[2px] h-px bg-white/50" />
              <div className="absolute inset-x-0 bottom-[2px] h-px bg-[#530c39]/40" />
            </div>

            {/* Draped Twin Pearl Garlands */}
            <svg
              viewBox="0 0 430 62"
              fill="none"
              className="pointer-events-none w-full h-14 -mt-3 opacity-95"
              aria-hidden="true"
            >
              <path
                d="M0 10Q108 54 215 16Q322 54 430 10"
                stroke="#fff9fd"
                strokeWidth="4.5"
                strokeDasharray="1 9"
                strokeLinecap="round"
                className="drop-shadow-[0_2px_3px_rgba(90,24,65,0.22)]"
              />
              <path
                d="M0 19Q108 60 215 20Q322 60 430 19"
                stroke="#f5e6f2"
                strokeWidth="3.2"
                strokeDasharray="1 8"
                strokeLinecap="round"
              />
            </svg>

            {/* Satin Bow + Pullable Pearl Jhumka centered neatly on the ribbon */}
            <div className="relative -mt-28 flex flex-col items-center">
              <motion.div
                animate={{ scale: [1, 1.035, 1] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <SatinBowSVG width={196} />
              </motion.div>

              <div
                className="relative -mt-14 transition-transform duration-100"
                style={{ transform: `translateY(${dragY * 0.45}px)` }}
              >
                <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white/55 blur-md animate-pulse" />
                <PearlJhumka scale={1.08} />
              </div>
            </div>

            {/* Clickable + Draggable Pull Hint Pill */}
            <div className="mt-2 flex flex-col items-center text-[#5d264d] animate-pearl-hint">
              <span
                className="text-base italic font-medium bg-white/75 hover:bg-white backdrop-blur-sm px-5 py-1.5 rounded-full border border-[#d5b47c]/55 shadow-md"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {invocation.pullHint}
              </span>
              <ChevronDown className="w-4 h-4 mt-1 text-[#8e2466]" />
            </div>
          </motion.div>

          {/* Bottom spacer so peacocks stay beautifully visible */}
          <div className="h-12 shrink-0" aria-hidden="true" />

          {/* Scalloped Pearl-Gold Lace Hem at the bottom of the rising curtain */}
          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-10 z-20"
            style={{
              background:
                "repeating-radial-gradient(circle at 20px 0px, transparent 0, transparent 10px, rgba(245,228,194,0.92) 11px, rgba(198,159,89,0.78) 13px, transparent 14px)",
            }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerOpen();
            }}
            className="absolute bottom-4 right-4 z-30 rounded-full bg-white/85 hover:bg-white text-[#5d2350] text-xs font-medium tracking-wide px-4 py-2 border border-[#c69f59]/50 shadow-md backdrop-blur-sm transition-all hover:scale-105 cursor-pointer"
          >
            {invocation.skipLabel}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
