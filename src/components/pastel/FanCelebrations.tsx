"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import type { CeremonyFanEvent } from "@/data/weddingData";
import { useLanguage } from "@/context/LanguageContext";
import { downloadEventICS } from "@/lib/calendar";
import {
  FloatingButterfly,
  PearlJhumka,
  SectionHeading,
  SparkleField,
} from "./PastelOrnaments";

function SealIcon({ id }: { id: CeremonyFanEvent["id"] }) {
  switch (id) {
    case "mehendi":
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <path d="M14 4C20 10 21 17 14 24C7 17 8 10 14 4Z" stroke="#fff3db" strokeWidth="1.6" />
          <path d="M14 9V19M10 14L14 11L18 14" stroke="#fff3db" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "sangeet":
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <path d="M8 21L10 11H18L20 21H8Z" stroke="#fff3db" strokeWidth="1.5" />
          <path d="M14 6V11M9 8H19" stroke="#fff3db" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="21" r="1.5" fill="#fff3db" />
          <circle cx="16" cy="21" r="1.5" fill="#fff3db" />
        </svg>
      );
    case "haldi":
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="3" fill="#fff3db" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="14"
              cy="7.5"
              rx="2.3"
              ry="3.6"
              stroke="#fff3db"
              strokeWidth="1.2"
              transform={`rotate(${a} 14 14)`}
            />
          ))}
        </svg>
      );
    case "pheras":
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <path d="M14 4C18 9 19 13 14 17C9 13 10 9 14 4Z" stroke="#fff3db" strokeWidth="1.6" />
          <path d="M7 19H21L19 23H9L7 19Z" stroke="#fff3db" strokeWidth="1.4" />
        </svg>
      );
    case "vidai":
      return (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <line x1="4" y1="14" x2="24" y2="14" stroke="#fff3db" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 14C9 8.5 19 8.5 20 14" stroke="#fff3db" strokeWidth="1.5" />
          <rect x="9" y="14" width="10" height="7" rx="1.2" stroke="#fff3db" strokeWidth="1.4" />
          <circle cx="14" cy="7" r="1.2" fill="#fff3db" />
        </svg>
      );
  }
}

function PleatedHandFan({
  event,
  open,
}: {
  event: CeremonyFanEvent;
  open: boolean;
}) {
  const blades = 11;
  return (
    <motion.div
      animate={open ? { rotate: [-1.4, 1.4, -1.4] } : { rotate: 0 }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "center bottom" }}
      className="relative flex flex-col items-center group"
    >
      <div className="relative w-[228px] sm:w-[260px] h-[122px] flex items-end justify-center overflow-visible">
        {Array.from({ length: blades }).map((_, idx) => {
          const mid = (blades - 1) / 2;
          const rel = idx - mid;
          const targetAngle = rel * 15.8;
          const foldedAngle = rel * 1.3;
          return (
            <motion.div
              key={idx}
              initial={false}
              animate={{
                rotate: open ? targetAngle : foldedAngle,
                scaleY: open ? 1 : 0.86,
              }}
              transition={{
                type: "spring",
                stiffness: 110,
                damping: 14,
                delay: open ? Math.abs(rel) * 0.05 : 0,
              }}
              style={{
                transformOrigin: "bottom center",
                background:
                  idx % 2 === 0
                    ? `linear-gradient(180deg, ${event.fanPrimary} 0%, ${event.fanSecondary} 78%, ${event.fanRib} 100%)`
                    : `linear-gradient(180deg, ${event.fanSecondary} 0%, ${event.fanPrimary} 80%, ${event.fanRib} 100%)`,
                borderColor: event.fanRib,
              }}
              className="absolute bottom-1 w-[27px] h-[110px] rounded-t-full border shadow-[inset_0_0_8px_rgba(255,255,255,0.5)] flex flex-col items-center pt-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#fff8ec]/95 shadow-xs" />
              <span className="w-px flex-1 bg-white/35 my-1.5" />
            </motion.div>
          );
        })}
      </div>

      <motion.div
        whileHover={{ scale: 1.08 }}
        className="relative z-10 -mt-5 rounded-full border-2 flex items-center justify-center shadow-[0_10px_24px_rgba(65,24,52,0.3)]"
        style={{
          background: event.sealGradient,
          borderColor: event.sealBorder,
          width: 60,
          height: 60,
        }}
      >
        <div className="absolute inset-1 rounded-full border border-dashed border-white/55 animate-slow-rotate" />
        <SealIcon id={event.id} />
      </motion.div>

      <div className="-mt-1.5">
        <PearlJhumka scale={0.86} />
      </div>
    </motion.div>
  );
}

function FanEventBlock({ event, index }: { event: CeremonyFanEvent; index: number }) {
  const [open, setOpen] = useState(false);
  const { data } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => setOpen(true)}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay: index * 0.04 }}
      onClick={() => setOpen((v) => !v)}
      className="flex flex-col items-center text-center cursor-pointer select-none py-4"
    >
      <PleatedHandFan event={event} open={open} />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 14 }}
        transition={{ duration: 0.8, delay: open ? 0.35 : 0 }}
        className="mt-2 max-w-xs"
      >
        <h3
          className="text-4xl sm:text-5xl text-[#4a2040] leading-tight"
          style={{ fontFamily: "var(--active-script)" }}
        >
          {event.title}
        </h3>

        <p className="mt-1 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#7e4a6c]">
          {event.dateLabel}
        </p>

        <p
          className="mt-2 text-lg text-[#44253b] font-medium"
          style={{ fontFamily: "var(--active-editorial)" }}
        >
          {event.venueName}
        </p>

        <p
          className="mt-1 text-sm italic text-[#6d4860] leading-relaxed"
          style={{ fontFamily: "var(--active-editorial)" }}
        >
          {event.description}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            downloadEventICS({
              title: `${event.title} — ${data.couple.brideFirst} ${data.couple.connector} ${data.couple.groomFirst}`,
              description: event.description,
              location: event.venueName,
              startISO: event.startISO,
              endISO: event.endISO,
              filename: `${event.id}.ics`,
            });
          }}
          className="mt-3 text-xs font-medium text-[#5d2350] underline underline-offset-4 decoration-[#c69f59] hover:text-[#8e2466] transition-colors cursor-pointer"
        >
          {data.calendar.addToCalendarLabel}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export function FanCelebrations() {
  const { data } = useLanguage();
  return (
    <section
      id="celebrations"
      className="relative py-20 sm:py-24 px-5 silk-paper-bg overflow-hidden"
    >
      <SparkleField count={14} seed={61} color="#e2c280" />
      <FloatingButterfly className="absolute top-24 right-8 sm:right-24" color="#d9897d" size={24} delay={0.2} />
      <FloatingButterfly className="absolute top-[38%] left-5 sm:left-20" color="#b88fc9" size={22} delay={1.4} />
      <FloatingButterfly className="absolute top-[66%] right-6 sm:right-28" color="#e4ab78" size={24} delay={2.1} />
      <FloatingButterfly className="absolute bottom-24 left-8 sm:left-24" color="#cc8fa9" size={20} delay={0.8} />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
        <SectionHeading
          plain={data.celebrations.headingPlain}
          accent={data.celebrations.headingAccent}
          className="mb-10"
        />

        <div className="w-full space-y-16 sm:space-y-20">
          {data.celebrations.events.map((ev, idx) => (
            <FanEventBlock key={ev.id} event={ev} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
