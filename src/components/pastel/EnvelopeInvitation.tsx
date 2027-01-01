"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
  FloatingButterfly,
  SectionHeading,
  SoftPetalRain,
  SparkleField,
  TinyGaneshaIcon,
} from "./PastelOrnaments";

function GoldCardRule() {
  return (
    <div
      className="flex items-center justify-center gap-2 w-40 sm:w-48 mx-auto my-2"
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c5a15a]" />
      <span className="w-1.5 h-1.5 rotate-45 border border-[#b58c3f] bg-[#e9d09c]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c5a15a]" />
    </div>
  );
}

export function EnvelopeInvitation() {
  const [opened, setOpened] = useState(false);
  const { data, lang } = useLanguage();
  const { envelopeCard, couple, invocation, weddingDate, venue, assets } = data;

  return (
    <section
      id="invitation"
      className="relative py-20 sm:py-26 px-4 sm:px-6 silk-paper-bg overflow-hidden"
    >
      <SparkleField count={12} seed={31} color="#d8b97c" />
      <FloatingButterfly
        className="absolute top-12 left-5 sm:left-16"
        color="#dba4c5"
        size={26}
        delay={0.3}
      />
      <FloatingButterfly
        className="absolute bottom-14 right-5 sm:right-20"
        color="#b697d6"
        size={22}
        delay={1.6}
      />

      <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
        <SectionHeading
          plain={envelopeCard.headingPlain}
          accent={envelopeCard.headingAccent}
          className="mb-10"
        />

        {/* 3D Perspective Hinged Folio revealing the Sculpted Gold-Arch Rose Card */}
        <motion.div
          onViewportEnter={() => {
            window.setTimeout(() => setOpened(true), 420);
          }}
          viewport={{ once: true, amount: 0.35 }}
          onClick={() => setOpened((v) => !v)}
          className="relative w-full max-w-[375px] aspect-[3/4] cursor-pointer select-none"
          style={{ perspective: "1500px" }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpened((v) => !v);
            }
          }}
          aria-label="Open or close invitation card"
        >
          {/* Inner 3D Embossed Ivory & Antique-Gold Mughal Arch Rose Card */}
          <motion.div
            animate={
              opened
                ? {
                    scale: 1,
                    y: 0,
                    boxShadow: "0 30px 75px rgba(84, 48, 28, 0.24)",
                  }
                : { scale: 0.96, y: 8 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full rounded-[6px] overflow-hidden bg-[#f5efe8] border border-[#e3d2b6]"
          >
            {/* Photorealistic 3D Sculpted Gold Arch & Blush Rose Artwork */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/luxury-card-bg.jpg"
              alt="Royal embossed gold arch wedding card"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover"
            />

            {/* Delicate sheen & soft drifting petals */}
            <div className="pointer-events-none absolute inset-0 silk-sheen opacity-25" />
            <SoftPetalRain count={5} seed={42} className="opacity-45" />

            {/* Live Antique-Gold Typography Centered Inside the Arch */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-start text-center pt-[27%] pb-[11%] px-[19%]">
              {/* Tiny Gold Ganesha Emblem */}
              <motion.div
                animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.65, delay: opened ? 0.3 : 0 }}
                className="mb-1"
              >
                <TinyGaneshaIcon color="#a88136" size={28} />
              </motion.div>

              {/* Invocation Line */}
              <motion.p
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.65, delay: opened ? 0.38 : 0 }}
                className="text-[10px] sm:text-[11px] leading-snug text-[#8b6b33] tracking-[0.04em]"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {invocation.topMantra}
              </motion.p>

              {/* Bride & Groom Names in Embossed Antique Gold */}
              <motion.div
                animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.8, delay: opened ? 0.48 : 0 }}
                className="mt-2 sm:mt-2.5 flex flex-col items-center"
              >
                <h3
                  className="text-[28px] sm:text-[34px] leading-[1.08] font-medium text-[#a37d35] drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)]"
                  style={{ fontFamily: "var(--active-editorial)" }}
                >
                  {couple.brideFirst}
                </h3>
                <span
                  className="text-sm sm:text-base text-[#b38c42] leading-tight my-0.5"
                  style={{ fontFamily: "var(--active-editorial)" }}
                >
                  {couple.connector}
                </span>
                <h3
                  className="text-[23px] sm:text-[28px] leading-[1.12] font-medium text-[#a37d35] drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)]"
                  style={{ fontFamily: "var(--active-editorial)" }}
                >
                  {couple.groomFirst}
                </h3>
              </motion.div>

              {/* Compact Parents Details */}
              <motion.div
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.65, delay: opened ? 0.56 : 0 }}
                className="mt-2 space-y-0.5 text-[8.5px] sm:text-[9.5px] leading-tight text-[#7f6232]"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                <p>
                  {couple.brideRelation} {couple.brideParents}
                </p>
                <p>
                  {couple.groomRelation} {couple.groomParents}
                </p>
              </motion.div>

              {/* Ceremony Title */}
              <motion.p
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.65, delay: opened ? 0.64 : 0 }}
                className={`mt-2.5 sm:mt-3 font-medium text-[#93702f] ${
                  lang === "en"
                    ? "text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em]"
                    : "text-xs sm:text-sm tracking-[0.06em]"
                }`}
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {lang === "en" ? "Shubh Vivah Ceremony" : "शुभ विवाह समारोह"}
              </motion.p>

              <GoldCardRule />

              {/* Wedding Date (NO time) */}
              <motion.p
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.65, delay: opened ? 0.72 : 0 }}
                className="text-[13px] sm:text-[15.5px] font-medium text-[#8a6628] leading-snug"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {weddingDate.weekdayFull}
              </motion.p>

              <GoldCardRule />

              {/* Venue Address */}
              <motion.div
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.65, delay: opened ? 0.8 : 0 }}
                className="text-[10.5px] sm:text-[11.5px] leading-snug text-[#84622b]"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                <p className="font-medium">
                  {lang === "en" ? `At ${venue.venueName}` : `${venue.venueName}`}
                </p>
                <p>
                  {lang === "en"
                    ? "Ghaghasara Bazar, Gorakhpur, UP"
                    : "घघसरा बाज़ार, गोरखपुर, उ.प्र."}
                </p>
              </motion.div>

              {/* Closing Family Line */}
              <motion.p
                animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.65, delay: opened ? 0.88 : 0 }}
                className="mt-auto pt-2 text-[11px] sm:text-[12.5px] italic text-[#926e2e]"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {envelopeCard.closingLine1} {envelopeCard.closingLine2}
              </motion.p>
            </div>
          </motion.div>

          {/* Outer Lilac Embroidered Silk Folio Cover — 3D hinged swing open */}
          <motion.div
            animate={
              opened
                ? { rotateY: -158, x: "-12%", opacity: 0.12 }
                : { rotateY: 0, x: "0%", opacity: 1 }
            }
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
            className="pointer-events-none absolute inset-0 rounded-[8px] overflow-hidden shadow-[0_26px_60px_rgba(74,22,56,0.3)] border border-[#c69f59]/65 bg-[#dcd2f0]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assets.silkCurtainBg}
              alt="Floral folio cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 silk-sheen opacity-55" />

            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#fdf9fc] border-2 border-[#d5b47c] shadow-[0_8px_24px_rgba(90,24,65,0.32)] flex items-center justify-center"
            >
              <TinyGaneshaIcon color="#5d2350" size={30} />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.p
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.6, repeat: Infinity }}
          className="mt-5 text-[11px] uppercase tracking-[0.14em] text-[#7a5c71]"
        >
          {opened ? envelopeCard.tapCloseHint : envelopeCard.tapOpenHint}
        </motion.p>
      </div>
    </section>
  );
}
