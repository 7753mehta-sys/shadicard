"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { downloadEventICS } from "@/lib/calendar";
import { FloatingButterfly, SectionHeading, SparkleField } from "./PastelOrnaments";

function HeartSVG({ beat }: { beat: boolean }) {
  return (
    <svg
      width="36"
      height="34"
      viewBox="0 0 36 34"
      fill="none"
      aria-hidden="true"
      className={beat ? "animate-heartbeat" : ""}
    >
      <path
        d="M18 30C18 30 4 21 4 11.5C4 6.5 8 3 12.5 3C15.3 3 17.2 4.6 18 6.4C18.8 4.6 20.7 3 23.5 3C28 3 32 6.5 32 11.5C32 21 18 30 18 30Z"
        fill="rgba(220,120,165,0.28)"
        stroke="#9b2868"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetISO: string): TimeLeft {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function MiniUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center px-3 py-2 rounded-xl bg-white/70 border border-[#d5b47c]/50 shadow-xs min-w-[66px]">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="text-2xl font-medium text-[#7c1d57] leading-none"
          style={{ fontFamily: "var(--font-editorial)" }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <span className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#7a5c71]">
        {label}
      </span>
    </div>
  );
}

export function SaveTheDateCalendar() {
  const { data, formatDigits } = useLanguage();
  const { weddingDate, calendar, couple } = data;
  const [inView, setInView] = useState(false);
  const [activeHeartDay, setActiveHeartDay] = useState<number | null>(null);
  const [settled, setSettled] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(weddingDate.targetISO));
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingDate.targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [weddingDate.targetISO]);

  const calendarCells = useMemo(() => {
    const firstDayIndex = new Date(
      weddingDate.year,
      weddingDate.month - 1,
      1
    ).getDay();
    const totalDays = new Date(weddingDate.year, weddingDate.month, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDayIndex; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [weddingDate.year, weddingDate.month]);

  useEffect(() => {
    if (!inView) return;
    const sequence = [4, 18, 25, weddingDate.weddingDay];
    let step = 0;
    setActiveHeartDay(sequence[0]);

    const timer = window.setInterval(() => {
      step += 1;
      if (step >= sequence.length) {
        setSettled(true);
        window.clearInterval(timer);
        return;
      }
      setActiveHeartDay(sequence[step]);
    }, 640);

    return () => window.clearInterval(timer);
  }, [inView, weddingDate.weddingDay]);

  return (
    <section
      id="save-the-date"
      className="relative py-20 sm:py-24 px-5 silk-paper-bg overflow-hidden"
    >
      <SparkleField count={10} seed={48} color="#d8b97c" />
      <FloatingButterfly className="absolute top-16 right-8 sm:right-24" color="#c89bc9" size={24} delay={0.9} />

      <motion.div
        onViewportEnter={() => setInView(true)}
        viewport={{ once: true, amount: 0.35 }}
        className="relative z-10 max-w-md mx-auto flex flex-col items-center"
      >
        <SectionHeading
          plain={calendar.headingPlain}
          accent={calendar.headingAccent}
          className="mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[356px] pt-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -18 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.25 }}
            className="relative z-20 mx-auto -mb-9 w-[76px] h-[76px] rounded-full plum-wax-seal border-2 border-[#f4dfec]/70 flex items-center justify-center text-center"
          >
            <span
              className="text-lg text-[#fff5fb] leading-tight px-1"
              style={{ fontFamily: "var(--active-script)" }}
            >
              {couple.monogram}
            </span>
          </motion.div>

          <div
            className="relative double-gold-card pt-14 pb-7 px-5 sm:px-6 text-center overflow-hidden"
            style={{
              borderRadius: "180px 180px 18px 18px / 110px 110px 18px 18px",
            }}
          >
            <div
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[158px] h-[158px] rounded-full border border-dashed border-[#c69f59]/55 animate-slow-rotate opacity-70"
              aria-hidden="true"
            />

            <p className="relative z-10 mb-5 flex items-baseline justify-center gap-2">
              <span
                className="text-4xl sm:text-5xl plum-gold-shimmer pr-1"
                style={{ fontFamily: "var(--active-script)" }}
              >
                {weddingDate.monthName}
              </span>
              <span
                className="text-2xl text-[#5a354e]"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {weddingDate.yearLabel}
              </span>
            </p>

            <div className="relative z-10 grid grid-cols-7 gap-1 mb-3 text-[11px] font-medium text-[#7b556f] uppercase tracking-wider">
              {calendar.weekdays.map((wd) => (
                <span key={wd}>{wd}</span>
              ))}
            </div>

            <div className="relative z-10 grid grid-cols-7 gap-y-2 gap-x-1">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <span key={`empty-${idx}`} className="h-9" />;
                }
                const isHeart = activeHeartDay === day;
                const isWeddingDay = day === weddingDate.weddingDay;
                return (
                  <motion.div
                    key={day}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.015, 0.45) }}
                    className="relative h-9 flex items-center justify-center text-sm"
                  >
                    {isHeart && (
                      <motion.span
                        layoutId="calendarHeart"
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      >
                        <HeartSVG beat={settled} />
                      </motion.span>
                    )}
                    <span
                      className={`relative z-10 transition-colors ${
                        isHeart || isWeddingDay
                          ? "text-[#8e2466] font-bold"
                          : "text-[#4a2b40]"
                      }`}
                    >
                      {formatDigits(day)}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 mt-5 pt-4 border-t border-[#d5b47c]/45 text-lg italic text-[#7a295b]"
              style={{ fontFamily: "var(--active-editorial)" }}
            >
              {weddingDate.weekdayFull}
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="mt-8 flex flex-col items-center"
        >
          <p
            className="text-xs italic text-[#7c4e6b] mb-3 tracking-wide"
            style={{ fontFamily: "var(--active-editorial)" }}
          >
            {calendar.countdownLabel}
          </p>
          <div className="flex items-center gap-2 sm:gap-3">
            <MiniUnit value={timeLeft ? formatDigits(timeLeft.days, 2) : "--"} label={calendar.unitLabels.days} />
            <MiniUnit value={timeLeft ? formatDigits(timeLeft.hours, 2) : "--"} label={calendar.unitLabels.hours} />
            <MiniUnit value={timeLeft ? formatDigits(timeLeft.minutes, 2) : "--"} label={calendar.unitLabels.mins} />
            <MiniUnit value={timeLeft ? formatDigits(timeLeft.seconds, 2) : "--"} label={calendar.unitLabels.secs} />
          </div>
        </motion.div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => downloadEventICS()}
          className="mt-7 text-xs sm:text-sm font-medium text-[#5d2350] underline underline-offset-4 decoration-[#c69f59] hover:text-[#8e2466] transition-colors cursor-pointer"
        >
          {calendar.addToCalendarLabel}
        </motion.button>
      </motion.div>
    </section>
  );
}
