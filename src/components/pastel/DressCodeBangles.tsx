"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { FloatingButterfly, SectionHeading, SparkleField } from "./PastelOrnaments";

const BANGLES = [
  { cx: 56, rx: 28, ry: 44, stroke: "#e5a3b8", width: 8 },
  { cx: 82, rx: 28, ry: 46, stroke: "#f0c857", width: 8 },
  { cx: 108, rx: 28, ry: 48, stroke: "#d9789d", width: 9 },
  { cx: 134, rx: 28, ry: 46, stroke: "#e3b33a", width: 8 },
  { cx: 162, rx: 30, ry: 49, stroke: "#b82d68", width: 10 },
];

export function DressCodeBangles() {
  const { data } = useLanguage();
  const { dressCode } = data;

  return (
    <section
      id="dress-code"
      className="relative py-20 sm:py-24 px-5 silk-paper-bg overflow-hidden"
    >
      <SparkleField count={8} seed={81} color="#e2c280" />
      <FloatingButterfly className="absolute bottom-16 right-6 sm:right-24" color="#d4937d" size={24} delay={0.5} />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs italic uppercase tracking-[0.18em] text-[#7a4b69] mb-2"
        >
          {dressCode.eyebrow}
        </motion.p>

        <SectionHeading
          plain={dressCode.headingPlain}
          accent={dressCode.headingAccent}
          className="mb-8"
        />

        {/* Iconic 5 Overlapping Ornamental Indian Bangles with roll-in & gentle float */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          className="my-2 flex justify-center"
        >
          <svg
            width="245"
            height="128"
            viewBox="0 0 220 120"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_14px_22px_rgba(90,24,65,0.18)]"
          >
            {BANGLES.map((b, i) => (
              <motion.g
                key={i}
                initial={{ x: -34 + i * 4, rotate: -18, opacity: 0 }}
                whileInView={{ x: 0, rotate: 0, opacity: 1 }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 15,
                  delay: i * 0.11,
                }}
              >
                <ellipse
                  cx={b.cx}
                  cy="60"
                  rx={b.rx}
                  ry={b.ry}
                  stroke={b.stroke}
                  strokeWidth={b.width}
                  fill="none"
                  transform={`rotate(-14 ${b.cx} 60)`}
                />
                <ellipse
                  cx={b.cx}
                  cy="60"
                  rx={b.rx}
                  ry={b.ry}
                  stroke={i === 4 ? "#fff3f9" : "#fffaf0"}
                  strokeWidth="2.3"
                  strokeDasharray="1.5 7"
                  strokeLinecap="round"
                  fill="none"
                  transform={`rotate(-14 ${b.cx} 60)`}
                />
              </motion.g>
            ))}
          </svg>
        </motion.div>

        <div className="mt-8 w-full space-y-6 text-left px-2">
          {dressCode.rows.map((row, idx) => (
            <motion.div
              key={row.timeLabel}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: idx * 0.15 }}
              className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-[#d5b47c]/35 pb-4"
            >
              <span
                className="text-xl italic text-[#5e2a4e] font-medium"
                style={{ fontFamily: "var(--active-editorial)" }}
              >
                {row.timeLabel}
              </span>
              <p className="text-xs sm:text-sm text-[#55364c] leading-relaxed">
                {row.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
