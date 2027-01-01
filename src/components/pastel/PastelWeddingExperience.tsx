"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { ScrollProgressRibbon } from "./PastelOrnaments";
import { SilkOpeningCurtain } from "./SilkOpeningCurtain";
import { HeroMandapVista } from "./HeroMandapVista";
import { EnvelopeInvitation } from "./EnvelopeInvitation";
import { SaveTheDateCalendar } from "./SaveTheDateCalendar";
import { FanCelebrations } from "./FanCelebrations";
import { CurtainMoments } from "./CurtainMoments";
import { DressCodeBangles } from "./DressCodeBangles";
import { VenueArchSection } from "./VenueArchSection";
import { royalAudio } from "@/lib/royalAudio";
import { YouTubeBackgroundAudio } from "./YouTubeBackgroundAudio";
import { PastelFooter } from "./PastelFooter";

function WeddingExperienceContent() {
  const { data } = useLanguage();
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [useFallbackAudio, setUseFallbackAudio] = useState(false);

  const hasYouTube =
    Boolean(data.audio.youtubeVideoId) && !data.audio.backgroundMusicUrl && !useFallbackAudio;

  useEffect(() => {
    document.body.style.overflow = curtainOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [curtainOpen]);

  useEffect(() => {
    return () => {
      royalAudio.stop();
    };
  }, []);

  const handleYouTubeFallback = useCallback(() => {
    setUseFallbackAudio(true);
    if (musicOn) {
      royalAudio.start(data.audio.backgroundMusicUrl);
    }
  }, [musicOn, data.audio.backgroundMusicUrl]);

  const handleUnlockStart = useCallback(() => {
    if (!hasYouTube) {
      royalAudio.playTempleBell(data.audio.bellSoundUrl);
      royalAudio.start(data.audio.backgroundMusicUrl);
    }
    setMusicOn(true);
  }, [hasYouTube, data.audio.bellSoundUrl, data.audio.backgroundMusicUrl]);

  const handleCurtainComplete = useCallback(() => {
    setCurtainOpen(true);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (musicOn) {
      royalAudio.stop();
      setMusicOn(false);
    } else {
      if (!hasYouTube) {
        royalAudio.start(data.audio.backgroundMusicUrl);
      }
      setMusicOn(true);
    }
  }, [musicOn, hasYouTube, data.audio.backgroundMusicUrl]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurtainOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex justify-center bg-[#ddd2ec]">
      {/* Dreamy blurred pastel silk ambient backdrop visible on tablets & desktops */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center scale-110 blur-2xl opacity-55 hidden sm:block"
        style={{ backgroundImage: `url(${data.assets.silkCurtainBg})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(248,242,253,0.4) 0%, rgba(168,132,196,0.38) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Official YouTube Background Audio Player */}
      {hasYouTube && (
        <YouTubeBackgroundAudio
          videoId={data.audio.youtubeVideoId}
          isPlaying={musicOn}
          onErrorFallback={handleYouTubeFallback}
        />
      )}

      {/* Centered Authentic Phone-View Royal Invitation Frame (full-bleed on mobile, 430px centered on desktop) */}
      <main className="relative w-full max-w-[430px] min-h-screen overflow-x-hidden bg-[#f3edf8] sm:border-x sm:border-[#d5b47c]/55 sm:shadow-[0_0_90px_rgba(74,22,56,0.28)]">
        {/* Floating EN | हिंदी Language Switcher anchored to phone frame */}
        <LanguageToggle />

        {/* Animated Pearl-Gold Scroll Progress Ribbon anchored to phone frame */}
        {curtainOpen && <ScrollProgressRibbon />}

        {/* Screen 1: Pull-the-Pearls Satin Bow & Rising Silk Curtain */}
        <SilkOpeningCurtain
          visible={!curtainOpen}
          onUnlockStart={handleUnlockStart}
          onComplete={handleCurtainComplete}
        />

        {/* Full Continuous Animated Invitation Story */}
        <div className="relative w-full">
          <HeroMandapVista />
          <EnvelopeInvitation />
          <SaveTheDateCalendar />
          <FanCelebrations />
          <CurtainMoments />
          <DressCodeBangles />
          <VenueArchSection />
          <PastelFooter onReplay={handleReplay} />
        </div>

        {/* Minimal Circular Floating Music Control anchored inside phone frame */}
        {curtainOpen && (
          <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-40">
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={handleToggleMusic}
              aria-label={musicOn ? "Mute music" : "Play music"}
              className="pointer-events-auto w-11 h-11 rounded-full bg-white/90 backdrop-blur-md text-[#5d2350] border border-[#d5b47c]/55 shadow-[0_8px_22px_rgba(74,22,56,0.22)] flex items-center justify-center cursor-pointer"
            >
              {musicOn ? (
                <div className="relative flex items-center justify-center">
                  <Music className="w-4 h-4" />
                  <span className="absolute -inset-2 rounded-full border border-[#8e2466]/35 animate-ping" />
                </div>
              ) : (
                <VolumeX className="w-4 h-4 opacity-60" />
              )}
            </motion.button>
          </div>
        )}
      </main>
    </div>
  );
}

export function PastelWeddingExperience() {
  return (
    <LanguageProvider>
      <WeddingExperienceContent />
    </LanguageProvider>
  );
}
