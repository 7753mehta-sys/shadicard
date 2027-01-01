"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading, SparkleField } from "./PastelOrnaments";

export function VenueArchSection() {
  const { data } = useLanguage();
  const { venue } = data;

  return (
    <section
      id="venue"
      className="relative pt-20 pb-24 sm:pt-24 sm:pb-28 px-5 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #f3edf8 0%, #f1e6f4 62%, #ece1f3 86%, #e8def4 100%)",
      }}
    >
      <SparkleField count={10} seed={91} color="#f5dfad" />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center text-center">
        <SectionHeading
          plain={venue.headingPrefix}
          accent={venue.city}
          className="mb-10"
        />

        {/* Expanding Mughal-Arched Venue Card */}
        <motion.div
          initial={{ scaleY: 0.22, opacity: 0.4 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "center" }}
          className="group relative w-full max-w-[334px] aspect-[1/1.02] p-1.5 bg-white shadow-[0_24px_55px_rgba(74,22,56,0.24)] rounded-t-[170px] rounded-b-xl border border-[#d5b47c]"
        >
          <div className="relative w-full h-full overflow-hidden rounded-t-[164px] rounded-b-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={venue.image}
              alt={venue.venueName}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Animated radar-pulse floating map pin */}
            <div className="absolute top-[30%] left-1/2 -translate-x-1/2 flex items-center justify-center">
              <span className="absolute w-10 h-10 rounded-full border-2 border-white/80 animate-pin-radar" />
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-10 h-10 rounded-full bg-white/88 backdrop-blur-xs shadow-md flex items-center justify-center text-[#8e2466]"
              >
                <MapPin className="w-5 h-5" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-7 max-w-xs"
        >
          <h3
            className="text-4xl italic text-[#4a1e3e]"
            style={{ fontFamily: "var(--active-editorial)" }}
          >
            {venue.venueName}
          </h3>
          <div className="mt-2 text-xs sm:text-sm text-[#4e2a43] space-y-0.5 leading-relaxed">
            {venue.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p
            className="mt-3 text-base italic text-[#5e2a4e]"
            style={{ fontFamily: "var(--active-editorial)" }}
          >
            {venue.note}
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs sm:text-sm font-medium text-[#5d2350] underline underline-offset-4 decoration-[#c69f59] hover:text-[#8e2466] transition-colors"
          >
            {venue.directionsLabel}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
