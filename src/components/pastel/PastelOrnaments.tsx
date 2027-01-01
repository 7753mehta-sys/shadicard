"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

function seeded(n: number): number {
  const x = Math.sin(n * 17.31 + 4.91) * 43758.5453;
  return x - Math.floor(x);
}

function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

/* Top scroll progress pearl-gold ribbon */
export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[3px] z-[60] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="w-full h-full"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "linear-gradient(90deg, #c69f59 0%, #8e2466 48%, #f0c9d8 78%, #c69f59 100%)",
            boxShadow: "0 0 10px rgba(142, 36, 102, 0.45)",
          }}
        />
      </motion.div>
    </div>
  );
}

/* Twinkling golden 4-point starlight sparkles */
export function SparkleField({
  count = 16,
  seed = 11,
  color = "#e3c584",
  className = "",
}: {
  count?: number;
  seed?: number;
  color?: string;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s = seed * 41 + i;
        return {
          left: round2(6 + seeded(s + 1) * 88),
          top: round2(6 + seeded(s + 2) * 88),
          size: Math.round(8 + seeded(s + 3) * 12),
          dur: round2(2.6 + seeded(s + 4) * 3.2),
          delay: round2(seeded(s + 5) * 4),
        };
      }),
    [count, seed]
  );

  if (!mounted) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {stars.map((st, idx) => (
        <svg
          key={idx}
          width={st.size}
          height={st.size}
          viewBox="0 0 24 24"
          fill="none"
          className="absolute"
          style={{
            left: `${st.left}%`,
            top: `${st.top}%`,
            animationName: "sparkleTwinkle",
            animationDuration: `${st.dur}s`,
            animationTimingFunction: "ease-in-out",
            animationDelay: `${st.delay}s`,
            animationIterationCount: "infinite",
          }}
        >
          <path
            d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
            fill={color}
          />
        </svg>
      ))}
    </div>
  );
}

/* Minimalist delicate Ganesha emblem */
export function TinyGaneshaIcon({
  color = "#6b2656",
  size = 34,
  className = "",
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M25 18L32 9L39 18"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="7" r="1.8" fill={color} />
      <path
        d="M21 24C12 22 9 31 15 38C19 42 23 39 24 34"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M43 24C52 22 55 31 49 38C45 42 41 39 40 34"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M22 21C26 17 38 17 42 21C44 26 42 35 37 38C34 40 34 45 36 48C38 51 35 55 31 53C28 51 28 47 30 45"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 22V26" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="27" cy="29" r="1.5" fill={color} />
      <circle cx="37" cy="29" r="1.5" fill={color} />
      <path
        d="M24 56Q32 60 40 56"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/* Ornate hanging beaded pearl & antique-gold jhumka tassel */
export function PearlJhumka({
  className = "",
  scale = 1,
}: {
  className?: string;
  scale?: number;
}) {
  return (
    <svg
      width={Math.round(32 * scale)}
      height={Math.round(62 * scale)}
      viewBox="0 0 32 62"
      fill="none"
      aria-hidden="true"
      className={`animate-jhumka ${className}`}
    >
      <line x1="16" y1="0" x2="16" y2="12" stroke="#c8a25d" strokeWidth="1.3" />
      <circle cx="16" cy="13" r="2.6" fill="#fff8f0" stroke="#c8a25d" strokeWidth="1" />
      <path
        d="M9 28C9 19 23 19 23 28H9Z"
        fill="url(#jhumkaGold)"
        stroke="#a87c32"
        strokeWidth="0.9"
      />
      <ellipse cx="16" cy="28" rx="8.5" ry="2.6" fill="#e5c98e" stroke="#a87c32" strokeWidth="0.8" />
      {[8, 12, 16, 20, 24].map((x, i) => {
        const drop = i === 2 ? 49 : i === 1 || i === 3 ? 44 : 38;
        return (
          <g key={x}>
            <line x1={x} y1="30" x2={x} y2={drop - 3} stroke="#d5b67c" strokeWidth="0.9" />
            <circle cx={x} cy={drop} r={i === 2 ? 2.5 : 1.9} fill="#fffafd" stroke="#d5b67c" strokeWidth="0.7" />
          </g>
        );
      })}
      <defs>
        <linearGradient id="jhumkaGold" x1="9" y1="19" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff1d2" />
          <stop offset="55%" stopColor="#d4ae69" />
          <stop offset="100%" stopColor="#9c702d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Delicate fluttering pastel-gold butterfly */
export function FloatingButterfly({
  className = "",
  color = "#d49ab8",
  size = 26,
  delay = 0,
}: {
  className?: string;
  color?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <div
      className={`pointer-events-none animate-butterfly ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 32"
        fill="none"
        className="animate-wings opacity-85"
        style={{ animationDelay: `${delay * 0.4}s` }}
      >
        <path
          d="M18 16C12 4 1 6 5 15C2 20 8 27 16 20Z"
          fill={color}
          fillOpacity="0.75"
          stroke="#b98a52"
          strokeWidth="0.85"
        />
        <path
          d="M18 16C24 4 35 6 31 15C34 20 28 27 20 20Z"
          fill={color}
          fillOpacity="0.75"
          stroke="#b98a52"
          strokeWidth="0.85"
        />
        <line x1="18" y1="10" x2="18" y2="23" stroke="#6f435a" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* Soft translucent falling blush/lavender petals */
export function SoftPetalRain({
  count = 14,
  seed = 7,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const palette = ["#e2b9d8", "#f3c8d8", "#d7c3ec", "#f8e2eb"];
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s = seed * 53 + i;
        return {
          left: round2(seeded(s + 1) * 100),
          size: Math.round(9 + seeded(s + 2) * 11),
          dur: round2(9 + seeded(s + 3) * 8),
          delay: round2(-seeded(s + 4) * 12),
          drift: Math.round((seeded(s + 5) - 0.5) * 110),
          color: palette[i % palette.length],
          rot: Math.round(seeded(s + 6) * 360),
        };
      }),
    [count, seed]
  );

  if (!mounted) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="absolute top-0 will-change-transform"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${Math.round(p.size * 1.3)}px`,
              animationName: "petalDrift",
              animationDuration: `${p.dur}s`,
              animationTimingFunction: "linear",
              animationDelay: `${p.delay}s`,
              animationIterationCount: "infinite",
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        >
          <svg
            viewBox="0 0 20 26"
            fill="none"
            className="w-full h-full drop-shadow-xs"
            style={{ transform: `rotate(${p.rot}deg)` }}
          >
            <path d="M10 1C17 7 19 16 10 25C1 16 3 7 10 1Z" fill={p.color} fillOpacity="0.86" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/* Shaded lush berry-plum satin ribbon bow */
export function SatinBowSVG({
  width = 230,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.72)}
      viewBox="0 0 260 186"
      fill="none"
      aria-hidden="true"
      className={`drop-shadow-[0_16px_26px_rgba(92,19,65,0.34)] ${className}`}
    >
      <path
        d="M118 82C102 108 82 140 60 166L86 158L94 176C110 144 122 114 130 88Z"
        fill="url(#bowTailL)"
      />
      <path
        d="M142 82C158 108 178 140 200 166L174 158L166 176C150 144 138 114 130 88Z"
        fill="url(#bowTailR)"
      />
      <path
        d="M124 72C94 28 32 14 26 56C21 90 66 96 122 80Z"
        fill="url(#bowLoopL)"
      />
      <path
        d="M116 74C88 46 46 38 40 58C38 72 68 82 114 76Z"
        fill="url(#bowInnerShade)"
        opacity="0.52"
      />
      <path
        d="M136 72C166 28 228 14 234 56C239 90 194 96 138 80Z"
        fill="url(#bowLoopR)"
      />
      <path
        d="M144 74C172 46 214 38 220 58C222 72 192 82 146 76Z"
        fill="url(#bowInnerShade)"
        opacity="0.52"
      />
      <path d="M52 44C74 42 96 52 116 68" stroke="#ffd8f0" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M208 44C186 42 164 52 144 68" stroke="#ffd8f0" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="114" y="54" width="32" height="36" rx="12" fill="url(#bowKnot)" />
      <path d="M120 62C126 60 134 60 140 62" stroke="#ffd4ee" strokeOpacity="0.58" strokeWidth="1.6" />
      <path d="M120 79C126 82 134 82 140 79" stroke="#530e39" strokeOpacity="0.5" strokeWidth="1.6" />

      <defs>
        <linearGradient id="bowLoopL" x1="26" y1="30" x2="122" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#df90c1" />
          <stop offset="42%" stopColor="#a73e7f" />
          <stop offset="100%" stopColor="#691549" />
        </linearGradient>
        <linearGradient id="bowLoopR" x1="234" y1="30" x2="138" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e59ac8" />
          <stop offset="42%" stopColor="#ab4384" />
          <stop offset="100%" stopColor="#691549" />
        </linearGradient>
        <linearGradient id="bowInnerShade" x1="130" y1="44" x2="130" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f0d35" />
          <stop offset="100%" stopColor="#b04a88" />
        </linearGradient>
        <linearGradient id="bowTailL" x1="60" y1="166" x2="126" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b34d8a" />
          <stop offset="55%" stopColor="#942b6c" />
          <stop offset="100%" stopColor="#5d1140" />
        </linearGradient>
        <linearGradient id="bowTailR" x1="200" y1="166" x2="134" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bc5492" />
          <stop offset="55%" stopColor="#962c6e" />
          <stop offset="100%" stopColor="#5d1140" />
        </linearGradient>
        <linearGradient id="bowKnot" x1="114" y1="54" x2="146" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e7a5cc" />
          <stop offset="48%" stopColor="#a03475" />
          <stop offset="100%" stopColor="#5f1141" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Signature editorial serif + flowing script heading adapting cleanly to EN & HI */
export function SectionHeading({
  plain,
  accent,
  className = "",
  light = false,
}: {
  plain: string;
  accent?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`text-4xl sm:text-5xl tracking-tight leading-tight text-center ${
        light ? "text-[#fff7fc]" : "text-[#44253b]"
      } ${className}`}
      style={{ fontFamily: "var(--active-editorial)" }}
    >
      <span className="font-medium">{plain}</span>
      {accent && (
        <>
          {" "}
          <span
            className={`text-[1.12em] font-normal ${
              light ? "text-[#ffd8ee]" : "plum-gold-shimmer"
            }`}
            style={{ fontFamily: "var(--active-script)" }}
          >
            {accent}
          </span>
        </>
      )}
    </motion.h2>
  );
}
