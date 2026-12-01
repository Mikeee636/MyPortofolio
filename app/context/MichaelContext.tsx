"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/* ---------------- Theme Context (Day / Night) ---------------- */
interface ThemeContextValue {
  night: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  night: true,
  toggle: () => {},
});

function subscribeTheme(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener("theme-change", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("theme-change", cb);
  };
}

function getThemeSnapshot() {
  return localStorage.getItem("michael-theme") !== "day";
}

function getThemeServerSnapshot() {
  return true;
}

export function MichaelThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const night = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    document.body.classList.toggle("night", night);
  }, [night]);

  const toggle = () => {
    localStorage.setItem("michael-theme", night ? "day" : "night");
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <ThemeContext.Provider value={{ night, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useMichaelTheme() {
  return useContext(ThemeContext);
}

/* ---------------- Reduced Motion Hook ---------------- */
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function useMichaelReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

/* ---------------- Music Context (blue - yung kai via YouTube IFrame API) ---------------- */
const YT_VIDEO_ID = "IpFX2vq8HKw";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getDuration: () => number;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement,
        opts: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface MusicContextValue {
  playing: boolean;
  pct: number;
  duration: number;
  volume: number;
  muted: boolean;
  error: string;
  togglePlay: () => void;
  seek: (pct: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MichaelMusicProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const pendingPlayRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const [duration, setDuration] = useState(214);
  const [volume, setVolumeState] = useState(0.1);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !ytContainerRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(ytContainerRef.current, {
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: YT_VIDEO_ID,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            if (destroyed) return;
            readyRef.current = true;
            e.target.setVolume(Math.round(volume * 100));
            if (muted) e.target.mute();
            else e.target.unMute();
            const dur = e.target.getDuration();
            if (dur > 0) setDuration(dur);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              setError("");
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (destroyed) return;
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            if (e.data === YTState.PLAYING) {
              setPlaying(true);
              setError("");
              const dur = e.target.getDuration();
              if (dur > 0) setDuration(dur);
            } else if (e.data === YTState.PAUSED) {
              setPlaying(false);
            } else if (e.data === YTState.ENDED) {
              e.target.seekTo(0, true);
              e.target.playVideo();
            }
          },
          onError: () => {
            if (destroyed) return;
            setPlaying(false);
            setError("Failed to play audio from YouTube.");
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    return () => {
      destroyed = true;
      readyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p || !readyRef.current) return;
      const dur = p.getDuration() || duration;
      const cur = p.getCurrentTime() || 0;
      if (dur > 0) {
        setDuration(dur);
        setPct(Math.min(1, Math.max(0, cur / dur)));
      }
    }, 450);
    return () => window.clearInterval(id);
  }, [playing, duration]);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    p.setVolume(Math.round(volume * 100));
    if (muted) p.mute();
    else p.unMute();
  }, [volume, muted]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p || !readyRef.current) {
      pendingPlayRef.current = true;
      setError("Loading music player...");
      return;
    }
    setError("");
    if (playing) {
      p.pauseVideo();
    } else {
      p.setVolume(Math.round(volume * 100));
      if (!muted) p.unMute();
      p.playVideo();
    }
  };

  const seek = (nextPct: number) => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    const dur = p.getDuration() || duration;
    if (!dur) return;
    const clamped = Math.min(1, Math.max(0, nextPct));
    p.seekTo(clamped * dur, true);
    setPct(clamped);
  };

  const setVolume = (nextVol: number) => {
    const clamped = Math.min(1, Math.max(0, nextVol));
    setVolumeState(clamped);
    if (clamped > 0 && muted) {
      setMuted(false);
    }
    const p = playerRef.current;
    if (p && readyRef.current) {
      p.setVolume(Math.round(clamped * 100));
      if (clamped > 0) p.unMute();
    }
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      const p = playerRef.current;
      if (p && readyRef.current) {
        if (next) p.mute();
        else p.unMute();
      }
      return next;
    });
  };

  return (
    <MusicContext.Provider
      value={{
        playing,
        pct,
        duration,
        volume,
        muted,
        error,
        togglePlay,
        seek,
        setVolume,
        toggleMute,
      }}
    >
      {children}
      <div
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-1 w-1 opacity-0"
        aria-hidden="true"
      >
        <div ref={ytContainerRef} />
      </div>
    </MusicContext.Provider>
  );
}

export function useMichaelMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMichaelMusic requires MichaelMusicProvider");
  }
  return ctx;
}
