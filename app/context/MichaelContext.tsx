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

/* ---------------- Music Context (About You - The 1975 + Volume) ---------------- */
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
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.05);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      setError("");
      el.volume = volume;
      el.muted = muted;
      el.play().catch(() =>
        setError("Klik tombol play sekali lagi untuk memutar audio.")
      );
    } else {
      el.pause();
    }
  };

  const seek = (nextPct: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(el.duration)) return;
    const clamped = Math.min(1, Math.max(0, nextPct));
    el.currentTime = clamped * el.duration;
    setPct(clamped);
  };

  const setVolume = (nextVol: number) => {
    const clamped = Math.min(1, Math.max(0, nextVol));
    setVolumeState(clamped);
    if (clamped > 0 && muted) {
      setMuted(false);
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      if (clamped > 0) audioRef.current.muted = false;
    }
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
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
      <audio
        ref={audioRef}
        src="/about-you.mp3"
        preload="metadata"
        loop
        onPlay={() => {
          setPlaying(true);
          setError("");
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setPct(0);
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration) {
            setPct(el.currentTime / el.duration);
          }
        }}
        onError={() => {
          setPlaying(false);
          setError("File audio belum tersedia atau gagal diputar.");
        }}
      />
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
