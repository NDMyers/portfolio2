"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { BASE_BAR_LEVEL, WAVEFORM_BAR_COUNT, nextWaveformFrame } from "./spotifyWaveform";

interface SpotifyEmbedProps {
  /** Spotify playlist/track/album URI (the ID portion of the URL) */
  playlistId?: string;
  entityType?: "playlist" | "track" | "album";
}

interface SpotifyPlaybackUpdate {
  data?: {
    isPaused?: boolean;
    isBuffering?: boolean;
  };
}

interface SpotifyEmbedController {
  addListener: (
    eventName: "ready" | "playback_update",
    callback: (event: SpotifyPlaybackUpdate) => void,
  ) => void;
  destroy?: () => void;
}

interface SpotifyIframeApi {
  createController: (
    target: HTMLElement,
    options: {
      uri: string;
      width?: string | number;
      height?: string | number;
    },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
    SpotifyIframeApi?: SpotifyIframeApi;
  }
}

let spotifyIframeApiPromise: Promise<SpotifyIframeApi> | null = null;

function loadSpotifyIframeApi(): Promise<SpotifyIframeApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Spotify iframe API is only available in the browser."));
  }

  if (window.SpotifyIframeApi) {
    return Promise.resolve(window.SpotifyIframeApi);
  }

  if (spotifyIframeApiPromise) {
    return spotifyIframeApiPromise;
  }

  spotifyIframeApiPromise = new Promise<SpotifyIframeApi>((resolve, reject) => {
    const previousReadyHandler = window.onSpotifyIframeApiReady;

    window.onSpotifyIframeApiReady = (api: SpotifyIframeApi) => {
      previousReadyHandler?.(api);
      window.SpotifyIframeApi = api;
      resolve(api);
    };

    const existingScript = document.querySelector<HTMLScriptElement>('script[data-spotify-iframe-api="true"]');
    if (existingScript) {
      existingScript.addEventListener(
        "error",
        () => {
          spotifyIframeApiPromise = null;
          reject(new Error("Failed to load Spotify iframe API script."));
        },
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.dataset.spotifyIframeApi = "true";
    script.onerror = () => {
      spotifyIframeApiPromise = null;
      reject(new Error("Failed to load Spotify iframe API script."));
    };

    document.body.appendChild(script);
  });

  return spotifyIframeApiPromise;
}

function WaveformVisualizer({ bars, isPlaying }: { bars: number[]; isPlaying: boolean }) {
  return (
    <div
      aria-label={isPlaying ? "Audio is playing" : "Audio is paused"}
      className="relative h-8 w-[136px] shrink-0 px-[5px] py-[4px]"
    >
      <div className="relative z-10 flex h-full items-end gap-[2px]">
        {bars.map((barLevel, index) => (
          <span
            key={`${index}-bar`}
            className="w-[4px] origin-bottom bg-swiss-red"
            style={{ height: `${Math.round(barLevel * 100)}%` }}
          />
        ))}
      </div>

      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-[3px] left-[3px] w-[1px] bg-swiss-red/70 ${isPlaying ? "opacity-100" : "opacity-0"}`}
        style={{ animation: isPlaying ? "waveform-scan 1.7s linear infinite" : "none" }}
      />
    </div>
  );
}

/**
 * A stylistically cohesive Spotify embed player
 * following the Swiss Style / Graphic Realism design system.
 */
export default function SpotifyEmbed({
  playlistId = "3mAE6Gc7w92GBgqxglgqDe",
  entityType = "playlist",
}: SpotifyEmbedProps) {
  const embedMountRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackEmbed, setUseFallbackEmbed] = useState(false);
  const [bars, setBars] = useState(() => Array.from({ length: WAVEFORM_BAR_COUNT }, () => BASE_BAR_LEVEL));

  const spotifyUri = useMemo(() => `spotify:${entityType}:${playlistId}`, [entityType, playlistId]);

  useEffect(() => {
    let isMounted = true;
    let controller: SpotifyEmbedController | null = null;

    loadSpotifyIframeApi()
      .then((api) => {
        if (!isMounted || !embedMountRef.current) {
          return;
        }

        setUseFallbackEmbed(false);
        embedMountRef.current.innerHTML = "";

        api.createController(
          embedMountRef.current,
          {
            uri: spotifyUri,
            width: "100%",
            height: 152,
          },
          (nextController) => {
            if (!isMounted) {
              nextController.destroy?.();
              return;
            }

            controller = nextController;

            nextController.addListener("ready", () => {
              if (isMounted) {
                setIsPlaying(false);
              }
            });

            nextController.addListener("playback_update", (event) => {
              if (!isMounted) {
                return;
              }

              const paused = event.data?.isPaused ?? true;
              const buffering = event.data?.isBuffering ?? false;
              setIsPlaying(!paused && !buffering);
            });
          },
        );
      })
      .catch(() => {
        if (isMounted) {
          setUseFallbackEmbed(true);
        }
      });

    return () => {
      isMounted = false;
      controller?.destroy?.();
    };
  }, [spotifyUri]);

  useEffect(() => {
    let animationFrameId = 0;

    const step = (frameTimeMs: number) => {
      setBars((currentBars) => {
        if (!isPlaying && currentBars.every((bar) => Math.abs(bar - BASE_BAR_LEVEL) < 0.001)) {
          return currentBars;
        }

        return nextWaveformFrame({
          bars: currentBars,
          isPlaying,
          frameTimeMs,
        });
      });

      animationFrameId = window.requestAnimationFrame(step);
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto mb-10 w-[90%] sm:w-full max-w-sm md:max-w-2xl"
    >
      {/* Geometric container with Swiss Style accents */}
      <div className="group relative">
        {/* Corner accents */}
        <div className="absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-swiss-red" />
        <div className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-swiss-red" />
        <div className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-swiss-red" />
        <div className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-swiss-red" />

        {/* Label + visualizer */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className={`ml-2 h-2 w-2 rounded-full ${isPlaying ? "animate-pulse bg-swiss-red" : "bg-swiss-cream/40"}`} />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-swiss-cream/60">Now Playing</span>
          </div>
          <WaveformVisualizer bars={bars} isPlaying={isPlaying} />
        </div>

        {/* Spotify Embed */}
        <div className="p-2 spotify-embed-shell relative overflow-hidden rounded-xl bg-swiss-black/50 backdrop-blur-sm">
          {useFallbackEmbed ? (
            <iframe
              data-testid="spotify-embed"
              style={{ borderRadius: "12px" }}
              src={`https://open.spotify.com/embed/${entityType}/${playlistId}?utm_source=generator&theme=0`}
              width="100%"
              height="152"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spotify Embed"
            />
          ) : (
            <div
              ref={embedMountRef}
              data-testid="spotify-embed"
              className="h-[152px] w-full"
              aria-label="Spotify player"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
