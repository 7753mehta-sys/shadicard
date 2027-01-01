"use client";

import React, { useEffect, useRef } from "react";

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement | string,
    config: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YouTubePlayer }) => void;
        onStateChange?: (event: { data: number; target: YouTubePlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YouTubePlayer;
  PlayerState?: {
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubeBackgroundAudioProps {
  videoId: string;
  isPlaying: boolean;
  onErrorFallback?: () => void;
}

export function YouTubeBackgroundAudio({
  videoId,
  isPlaying,
  onErrorFallback,
}: YouTubeBackgroundAudioProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const readyRef = useRef(false);
  const isPlayingRef = useRef(isPlaying);
  const fallbackRef = useRef(onErrorFallback);

  isPlayingRef.current = isPlaying;
  fallbackRef.current = onErrorFallback;

  useEffect(() => {
    if (!videoId) return;

    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !containerRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        width: 1,
        height: 1,
        playerVars: {
          autoplay: isPlayingRef.current ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: videoId,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            readyRef.current = true;
            try {
              event.target.unMute();
              event.target.setVolume(75);
              if (isPlayingRef.current) {
                event.target.playVideo();
              }
            } catch {
              // ignore autoplay restrictions until user clicks toggle
            }
          },
          onStateChange: (event) => {
            // Ensure seamless loop even on mobile Safari
            if (event.data === 0 && isPlayingRef.current) {
              try {
                event.target.playVideo();
              } catch {
                // ignore
              }
            }
          },
          onError: () => {
            fallbackRef.current?.();
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        tag.onerror = () => {
          fallbackRef.current?.();
        };
        document.body.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      readyRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, [videoId]);

  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      if (isPlaying) {
        playerRef.current.unMute();
        playerRef.current.setVolume(75);
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch {
      // ignore
    }
  }, [isPlaying]);

  if (!videoId) return null;

  return (
    <div
      className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
      aria-hidden="true"
    >
      <div ref={containerRef} />
    </div>
  );
}
