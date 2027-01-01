"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand, ChevronLeft, ChevronRight } from "lucide-react";
import type { CurtainMoment } from "@/data/weddingData";
import { useLanguage } from "@/context/LanguageContext";
import {
  FloatingButterfly,
  PearlJhumka,
  SectionHeading,
  SoftPetalRain,
  SparkleField,
} from "./PastelOrnaments";

function MomentCurtainFrame({
  item,
  index,
  onExpand,
}: {
  item: CurtainMoment;
  index: number;
  onExpand: (index: number) => void;
}) {
  const [revealed, setRevealed] = useState(false);

  // Distinct cinematic 3D entrance per card
  const initialPose =
    index === 0
      ? { opacity: 0, x: -58, y: 24, rotateY: 16, scale: 0.9 }
      : index === 1
      ? { opacity: 0, x: 0, y: 64, rotateY: 0, scale: 0.88 }
      : { opacity: 0, x: 58, y: 24, rotateY: -16, scale: 0.9 };

  return (
    <motion.div
      initial={initialPose}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateY: 0, scale: 1 }}
      onViewportEnter={() => {
        window.setTimeout(() => setRevealed(true), 320 + index * 220);
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 1.0,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: "1200px" }}
      className="flex flex-col items-center text-center select-none w-full"
    >
      {/* Subtle continuous floating wrapper */}
      <motion.div
        animate={revealed ? { y: [0, -7, 0] } : { y: 0 }}
        transition={{
          duration: 4.8 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.4,
        }}
        className="w-full max-w-[330px] relative"
      >
        {/* Top antique-gold diamond crown crest above arch */}
        <div
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
          aria-hidden="true"
        >
          <span className="w-3 h-3 rotate-45 bg-gradient-to-br from-[#fff2d4] via-[#d5af66] to-[#9b742c] border border-white/80 shadow-sm" />
        </div>

        <div
          onClick={() => (revealed ? onExpand(index) : setRevealed(true))}
          className="group relative w-full aspect-[3/4] overflow-hidden cursor-pointer p-2.5 transition-shadow duration-500 hover:shadow-[0_32px_76px_rgba(142,36,102,0.3)]"
          style={{
            borderRadius: "180px 180px 24px 24px / 130px 130px 24px 24px",
            background:
              "linear-gradient(155deg, #fff8eb 0%, #e4c686 38%, #c39747 68%, #f6e4bc 100%)",
            boxShadow:
              "0 20px 50px rgba(84, 24, 62, 0.2), inset 0 0 0 2px rgba(255,255,255,0.65)",
          }}
        >
          <div
            className="relative w-full h-full overflow-hidden bg-[#f2e8f6] border border-white/80"
            style={{
              borderRadius: "170px 170px 18px 18px / 122px 122px 18px 18px",
            }}
          >
            {/* Couple portrait framed from top so faces, hair & maang tikka are never cropped */}
            <motion.img
              src={item.image}
              alt={item.caption}
              animate={
                revealed
                  ? { scale: [1, 1.045, 1], opacity: 1 }
                  : { scale: 1.12, opacity: 0.35 }
              }
              transition={
                revealed
                  ? {
                      scale: {
                        duration: 9.5 + index * 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      opacity: { duration: 0.8 },
                    }
                  : { duration: 0.6 }
              }
              className="w-full h-full object-cover object-[50%_12%] transition-transform duration-700 group-hover:scale-105"
            />

            {/* Diagonal golden shimmer light sweep right as curtains part */}
            <motion.div
              initial={{ x: "-140%" }}
              animate={revealed ? { x: "140%" } : { x: "-140%" }}
              transition={{ duration: 1.3, delay: 0.45, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/55 to-transparent -skew-x-12"
              aria-hidden="true"
            />

            {/* Soft inner pearl-gold hairline arch accent */}
            <div
              className="pointer-events-none absolute inset-2 border border-white/55"
              style={{
                borderRadius: "162px 162px 12px 12px / 116px 116px 12px 12px",
              }}
              aria-hidden="true"
            />

            {/* Hover expand pill */}
            {revealed && (
              <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#5d2350] flex items-center justify-center shadow-lg">
                <Expand className="w-4 h-4" />
              </span>
            )}

            {/* LEFT Parting Sheer Lilac Silk Curtain */}
            <motion.div
              initial={{ x: "0%" }}
              animate={revealed ? { x: "-104%" } : { x: "0%" }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-[51%] shadow-[8px_0_22px_rgba(74,22,56,0.22)] border-r border-[#d5b47c]"
              style={{
                background:
                  "linear-gradient(90deg, #d7c9eb 0%, #e7dcf5 65%, #f5eefb 100%)",
              }}
            >
              <div className="w-full h-full opacity-45 silk-sheen" />
              <div
                className="absolute right-0 inset-y-0 w-3 opacity-80"
                style={{
                  background:
                    "repeating-linear-gradient(180deg, #d8bc82 0px, #d8bc82 3px, transparent 3px, transparent 8px)",
                }}
              />
            </motion.div>

            {/* RIGHT Parting Sheer Lilac Silk Curtain */}
            <motion.div
              initial={{ x: "0%" }}
              animate={revealed ? { x: "104%" } : { x: "0%" }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 right-0 w-[51%] shadow-[-8px_0_22px_rgba(74,22,56,0.22)] border-l border-[#d5b47c]"
              style={{
                background:
                  "linear-gradient(270deg, #d7c9eb 0%, #e7dcf5 65%, #f5eefb 100%)",
              }}
            >
              <div className="w-full h-full opacity-45 silk-sheen" />
              <div
                className="absolute left-0 inset-y-0 w-3 opacity-80"
                style={{
                  background:
                    "repeating-linear-gradient(180deg, #d8bc82 0px, #d8bc82 3px, transparent 3px, transparent 8px)",
                }}
              />
            </motion.div>

            {/* Center Hanging Pearl Jhumka that fades out gracefully as curtains part */}
            <motion.div
              animate={
                revealed
                  ? { opacity: 0, y: -24, scale: 0.8 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{ duration: 0.7 }}
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <PearlJhumka scale={0.95} />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CurtainMoments() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { data } = useLanguage();
  const items = data.moments.items;
  const activeMoment = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  return (
    <section
      id="moments"
      className="relative py-24 sm:py-28 px-5 sm:px-8 silk-paper-bg overflow-hidden"
    >
      <SparkleField count={16} seed={71} color="#e0c285" />
      <SoftPetalRain count={10} seed={75} className="opacity-65" />
      <FloatingButterfly className="absolute top-20 left-6 sm:left-16" color="#d9a1c3" size={24} delay={0.3} />
      <FloatingButterfly className="absolute bottom-20 right-6 sm:right-20" color="#b697d6" size={22} delay={1.7} />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <SectionHeading
          plain={data.moments.headingPlain}
          accent={data.moments.headingAccent}
          className="mb-12"
        />

        {/* Authentic phone-view vertical luxury portrait stack */}
        <div className="w-full grid grid-cols-1 gap-12 items-start justify-items-center">
          {items.map((item, idx) => (
            <MomentCurtainFrame
              key={item.id}
              item={item}
              index={idx}
              onExpand={setActiveIndex}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox with Previous / Next Navigation */}
      <AnimatePresence>
        {activeMoment && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[70] bg-[#2e0e22]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/90 text-[#5d2350] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#5d2350] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#5d2350] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activeMoment.id}
              initial={{ scale: 0.88, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-fit max-h-[90vh] rounded-3xl p-2.5 overflow-hidden text-center"
              style={{
                background:
                  "linear-gradient(145deg, #fff6e6 0%, #dfc07f 50%, #f7e6c2 100%)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
              }}
            >
              <div className="rounded-2xl overflow-hidden bg-[#f5edf8]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeMoment.image}
                  alt={activeMoment.caption}
                  className="max-h-[82vh] w-auto max-w-[86vw] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
