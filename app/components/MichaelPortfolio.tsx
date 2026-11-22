"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  useMichaelMusic,
  useMichaelReducedMotion,
  useMichaelTheme,
} from "../context/MichaelContext";
import { CloudShader } from "./MichaelCloudShader";
import { CometCard } from "./MichaelCometCard";
import { PROJECTS, type ProjectItem } from "../data/projects";

/* ---------------- Certificate Data ---------------- */
export interface CertificateItem {
  id: string;
  number: string;
  issuer: string;
  date: string;
  title: string;
  image: string;
  color: "lavender" | "peach" | "blue";
  description: string;
  skills: string[];
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "cert-001",
    number: "01",
    issuer: "MONGODB · SMARTBRIDGE",
    date: "SEP 2026",
    title: "MongoDB Node.js Developer Path",
    image: "/assets/certificates/cert-001.png",
    color: "lavender",
    description:
      "Sertifikasi jalur pengembang resmi dari MongoDB bersama SmartBridge yang mencakup perancangan skema NoSQL, integrasi driver Node.js, agregasi data tingkat lanjut, serta optimasi performa query pada aplikasi produksi.",
    skills: ["MongoDB", "Node.js", "Aggregation Pipeline", "NoSQL Schema Design"],
  },
  {
    id: "cert-002",
    number: "02",
    issuer: "LPPI · DIGDAYA",
    date: "AUG 2026",
    title: "Digdaya Practitioner Phase",
    image: "/assets/certificates/cert-002.png",
    color: "peach",
    description:
      "Sertifikasi tahap praktisi pada program LPPI Digdaya yang berfokus pada implementasi solusi teknologi finansial dan transformasi sistem digital berstandar industri.",
    skills: ["Digital Transformation", "System Architecture", "FinTech Solutions", "Agile Delivery"],
  },
  {
    id: "cert-003",
    number: "03",
    issuer: "FTI UNIVERSITAS TARUMANAGARA",
    date: "DEC 2025",
    title: "Lab Assistant — Statistics & Calculus",
    image: "/assets/certificates/cert-003.png",
    color: "blue",
    description:
      "Penghargaan dan sertifikat tugas sebagai Asisten Laboratorium Fakultas Teknologi Informasi Universitas Tarumanagara (UNTAR) untuk mata kuliah Statistika dan Kalkulus, membimbing praktikum serta evaluasi mahasiswa.",
    skills: ["Statistics", "Calculus", "Academic Mentoring", "Data Analysis"],
  },
  {
    id: "cert-004",
    number: "04",
    issuer: "BEM FTI UNTAR",
    date: "JUN 2025",
    title: "I/O Festival 2025 — Partnership & Management",
    image: "/assets/certificates/cert-004.png",
    color: "peach",
    description:
      "Sertifikat kepanitiaan nasional I/O Festival 2025 yang diselenggarakan oleh BEM FTI UNTAR pada divisi Partnership & Management, mengelola kolaborasi mitra industri, sponsor, dan operasional acara kompetisi teknologi.",
    skills: ["Partnership Management", "Event Operations", "External Relations", "Team Leadership"],
  },
  {
    id: "cert-005",
    number: "05",
    issuer: "IBM SKILLSBUILD",
    date: "MAY 2026",
    title: "Build an AI Agent",
    image: "/assets/certificates/cert-005.png",
    color: "lavender",
    description:
      "Sertifikasi kompetensi dari IBM SkillsBuild dalam merancang, membangun, dan mengintegrasikan AI Agent otonom menggunakan Large Language Models (LLM), prompt orchestration, dan reasoning workflows.",
    skills: ["AI Agents", "LLM Orchestration", "Prompt Engineering", "IBM Cloud AI"],
  },
  {
    id: "cert-006",
    number: "06",
    issuer: "MONGODB UNIVERSITY",
    date: "SEP 2026",
    title: "MongoDB Indexing Design Fundamentals",
    image: "/assets/certificates/cert-006.png",
    color: "blue",
    description:
      "Sertifikasi teknis MongoDB mengenai prinsip desain indexing (Single Field, Compound, Multikey, dan Text Index), analisis eksekusi query dengan explain plan, serta optimasi latensi database.",
    skills: ["Database Indexing", "Query Optimization", "Compound Indexes", "Performance Tuning"],
  },
  {
    id: "cert-007",
    number: "07",
    issuer: "IBM SKILLSBUILD",
    date: "SEP 2026",
    title: "Getting Started with Data",
    image: "/assets/certificates/cert-007.png",
    color: "peach",
    description:
      "Sertifikasi fondasi sains data dari IBM SkillsBuild yang meliputi siklus hidup pengolahan data, pembersihan data (data wrangling), analisis eksploratif, serta visualisasi insight berbasis data.",
    skills: ["Data Science", "Data Cleaning", "Exploratory Analysis", "Data Visualization"],
  },
  {
    id: "cert-008",
    number: "08",
    issuer: "MONGODB UNIVERSITY",
    date: "SEP 2026",
    title: "MongoDB Basics for Students",
    image: "/assets/certificates/cert-008.png",
    color: "lavender",
    description:
      "Sertifikasi fundamental MongoDB untuk mahasiswa yang mencakup konsep database berbasis dokumen (BSON/JSON), operasi CRUD, pemodelan data dasar, dan pengelolaan cluster di MongoDB Atlas.",
    skills: ["MongoDB Atlas", "CRUD Operations", "Document Model", "Cloud Database"],
  },
];

const ABOUT_STRENGTHS = [
  {
    number: "01",
    icon: "◈",
    title: "Universitas Tarumanagara",
    text: "Mahasiswa aktif S1 Information Technology (Semester 5) dengan capaian IPK 3.30 / 4.00 serta Asisten Laboratorium Statistika & Kalkulus FTI UNTAR.",
  },
  {
    number: "02",
    icon: "✳",
    title: "Full-Stack Web Craft",
    text: "Membangun aplikasi web modern end-to-end dengan Laravel, Livewire, Next.js, React, TypeScript, Tailwind CSS, PostgreSQL (Supabase), dan MongoDB.",
  },
  {
    number: "03",
    icon: "⌘",
    title: "System & Product Thinking",
    text: "Merancang arsitektur bersih dan integrasi nyata—mulai dari payment gateway Midtrans, logistik Biteship, autentikasi JWT, hingga sistem POS pintar.",
  },
];

/* ---------------- Hoverable Letter Helper ---------------- */
function HoverLetters({ text }: { text: string }) {
  return (
    <>
      {[...text].map((ch, idx) => (
        <span
          key={idx}
          className={`h-letter${ch === " " ? " h-space" : ""}`}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );
}

/* ---------------- Rolling Word Component ---------------- */
const ROLL_WORDS = ["Builds", "Codes", "Ships", "Solves"];

function RollingHeadlineWord() {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const el = ref.current;
    if (!el) return;
    const words = Array.from(
      el.querySelectorAll<HTMLElement>(".roll-word")
    );
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentIndex = 0;
    let activeAnims: Animation[] = [];
    let unmounted = false;
    let occluded = false;
    let rafId = 0;
    const aboutEl = document.getElementById("about");

    function resetPositions() {
      words.forEach((w, idx) => {
        w.style.opacity = idx === currentIndex ? "1" : "0";
        w.style.transform =
          idx === currentIndex ? "translateY(0)" : "translateY(100%)";
      });
      activeAnims.forEach((a) => a.cancel());
      activeAnims = [];
      if (el) delete el.dataset.rolling;
    }

    function step() {
      if (unmounted || reducedMq.matches || document.hidden || occluded || !el)
        return;
      const nextIndex = (currentIndex + 1) % words.length;
      el.dataset.rolling = "true";
      const opts: KeyframeAnimationOptions = {
        duration: 600,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      };
      activeAnims = [
        words[currentIndex].animate(
          [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-100%)", opacity: 0 },
          ],
          opts
        ),
        words[nextIndex].animate(
          [
            { transform: "translateY(100%)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          opts
        ),
      ];
      Promise.all(activeAnims.map((a) => a.finished))
        .then(() => {
          if (!unmounted) {
            currentIndex = nextIndex;
            resetPositions();
            timer = setTimeout(step, 1600);
          }
        })
        .catch(() => {});
    }

    function restart() {
      clearTimeout(timer);
      resetPositions();
      if (!reducedMq.matches && !document.hidden && !occluded) {
        timer = setTimeout(step, 1600);
      }
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const nextOccluded = Boolean(
            aboutEl && aboutEl.getBoundingClientRect().top <= 0
          );
          if (nextOccluded !== occluded) {
            occluded = nextOccluded;
            restart();
          }
        });
      }
    }

    restart();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    reducedMq.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);

    return () => {
      unmounted = true;
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      reducedMq.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
      activeAnims.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <span
      ref={ref}
      id="scramble"
      aria-label="Builds, codes, ships, and solves"
      className="h-line designer absolute overflow-clip whitespace-nowrap font-serif-display text-[156px] font-normal tracking-[3.1px] text-[var(--cream-text)]"
      style={{ height: "1.2em", lineHeight: 1.2 }}
    >
      <span className="roll inline-grid" aria-hidden="true">
        {ROLL_WORDS.map((word, idx) => (
          <span
            key={word}
            className="roll-word block leading-[1.2]"
            style={{
              gridArea: "1 / 1",
              opacity: idx === 0 ? 1 : 0,
            }}
          >
            {[...word].map((ch, cIdx) => (
              <span key={cIdx} className="h-letter">
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------------- Tape Recorder Disk ---------------- */
function RecorderDisk({ playing }: { playing: boolean }) {
  return (
    <div
      className="recorder-disk relative h-[89px] w-[89px] flex-shrink-0 overflow-hidden rounded-full border-[3px] border-[#373535] shadow-[0_0_0_2px_#62615e]"
      style={
        playing ? { animation: "disk-spin 1.8s linear infinite" } : undefined
      }
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, rgb(18,18,18) 0%, rgb(18,18,18) 8.76%, rgb(39,39,39) 10.18%, rgb(59,59,59) 11.59%, rgb(80,80,80) 13.01%, rgb(100,100,100) 14.42%, rgb(79,79,79) 18.19%, rgb(59,59,59) 21.95%, rgb(38,38,38) 31%, rgb(18,18,18) 40.04%, rgb(18,18,18) 59.51%, rgb(39,39,39) 61.29%, rgb(59,59,59) 63.07%, rgb(80,80,80) 64.84%, rgb(100,100,100) 66.62%, rgb(79,79,79) 68.72%, rgb(57,57,57) 70.82%, rgb(38,38,38) 80.96%, rgb(18,18,18) 91.1%, rgb(18,18,18) 100%)",
        }}
      />
      <img
        src="/assets/michael/imgDisk.webp"
        alt=""
        className="absolute inset-0 h-full w-full rounded-full object-cover"
        style={{ mixBlendMode: "color-dodge", opacity: 0.1 }}
      />
      <img
        src="/assets/michael/imgEllipse13.svg"
        alt=""
        width={32.19}
        height={32.19}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <img
        src="/assets/michael/imgEllipse12.svg"
        alt=""
        width={18.45}
        height={18.45}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <img
        src="/assets/michael/imgEllipse11.svg"
        alt=""
        width={5.94}
        height={5.94}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(
    2,
    "0"
  )}`;
}

/* ---------------- Tape Recorder Player (About You - The 1975 + Volume) ---------------- */
function TapeRecorder() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const volSliderRef = useRef<HTMLDivElement | null>(null);
  const {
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
  } = useMichaelMusic();
  const [draggingSeek, setDraggingSeek] = useState(false);
  const [draggingVol, setDraggingVol] = useState(false);

  const effectiveVol = muted ? 0 : volume;

  function calcSliderPct(
    e: React.PointerEvent<HTMLDivElement>,
    el: HTMLDivElement | null,
    knobSize = 23.45
  ) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const half = knobSize / 2;
    return Math.min(
      Math.max((e.clientX - rect.left - half) / (rect.width - knobSize), 0),
      1
    );
  }

  const knobLeft = `calc(${100 * pct}% - ${23.45 * pct}px)`;
  const barWidth = `calc(${100 * pct}% + ${11.725 - 23.45 * pct}px)`;

  const volKnobLeft = `calc(${100 * effectiveVol}% - ${16 * effectiveVol}px)`;
  const volBarWidth = `calc(${100 * effectiveVol}% + ${8 - 16 * effectiveVol}px)`;

  return (
    <>
      <div
        className="recorder relative flex items-center gap-[18px] rounded-[48px] border border-[#c9c9c9] bg-[#dfdcd5] px-5 py-4 shadow-[0_11px_9.6px_0_rgba(0,0,0,0.25)] after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:shadow-[inset_0_5px_7.3px_2px_#f5f1ee,inset_-2px_-10px_2.3px_0_#b8b7b2] after:content-['']"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (
            !target.closest(
              "#play-slider, #volume-slider, #mute-btn, a, button"
            )
          ) {
            togglePlay();
          }
        }}
      >
        <RecorderDisk playing={playing} />

        <div className="recorder-center flex w-[186px] flex-col items-center self-stretch">
          <p className="mb-1 w-full text-center font-jetbrains-mono text-[11px] tracking-[-0.12px] text-[#070707]">
            About You
            <span className="recorder-artist">The 1975</span>
          </p>

          {/* Seek Progress Slider */}
          <div
            id="play-slider"
            ref={sliderRef}
            className={`relative h-[23.45px] w-full touch-none ${
              draggingSeek ? "cursor-grabbing" : "cursor-pointer"
            }`}
            onPointerDown={(e) => {
              if (duration) {
                setDraggingSeek(true);
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                seek(calcSliderPct(e, sliderRef.current, 23.45));
              }
            }}
            onPointerMove={(e) => {
              if (draggingSeek) {
                seek(calcSliderPct(e, sliderRef.current, 23.45));
              }
            }}
            onPointerUp={() => setDraggingSeek(false)}
          >
            <div className="absolute inset-x-0 top-[5.58px] h-[12.29px] overflow-hidden rounded-full bg-[#686360] shadow-[0_3px_1px_0_#ededed] after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_-1px_3px_0_rgba(0,0,0,0.2),inset_3px_3px_3.4px_0_rgba(0,0,0,0.5)] after:content-['']">
              <div
                className={`absolute left-0 top-[0.46px] h-[11.83px] bg-[var(--gold)] ${
                  draggingSeek
                    ? ""
                    : "transition-[width] duration-[120ms] ease-linear"
                }`}
                style={{ width: barWidth }}
              />
            </div>
            <div
              className={`absolute top-0 flex items-center justify-center rounded-full border border-[#e4e5e5] shadow-[2px_4px_4px_0_rgba(0,0,0,0.25)] ${
                draggingSeek
                  ? ""
                  : "transition-[left] duration-[120ms] ease-linear"
              }`}
              style={{
                left: knobLeft,
                width: "23.45px",
                height: "23.45px",
                background:
                  "radial-gradient(circle at 50% 50%, #f6f4f5 0%, #caccc9 100%)",
              }}
            >
              <span
                className="h-[7.32px] w-[7.32px] rounded-full shadow-[0_1px_1.9px_0_rgba(0,0,0,0.51)]"
                style={{
                  background:
                    "linear-gradient(150deg, #ffffff 15.95%, #8d8b8f 70.17%)",
                }}
              />
            </div>
          </div>

          <div className="flex w-full justify-between font-jetbrains-mono text-[10px] tracking-[-0.1px] text-[#070707]">
            <span>{formatTime(pct * duration)}</span>
            <span>{duration ? formatTime(duration) : "5:26"}</span>
          </div>

          {/* Play Button & Volume Control Row */}
          <div className="mt-1.5 flex w-full items-center justify-between gap-2.5">
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              className="relative h-[38px] w-[38px] flex-shrink-0 rounded-full transition-transform duration-[180ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-[0.92]"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
            >
              {playing ? (
                <>
                  <img
                    src="/assets/michael/imgPlayCircle.svg"
                    alt=""
                    className="absolute inset-0 h-full w-full"
                  />
                  <span className="absolute inset-0 flex items-center justify-center gap-1">
                    <span className="h-[12px] w-[3.5px] rounded-xs bg-[#070707]" />
                    <span className="h-[12px] w-[3.5px] rounded-xs bg-[#070707]" />
                  </span>
                </>
              ) : (
                <>
                  <img
                    src="/assets/michael/imgPlayCircle.svg"
                    alt=""
                    className="absolute inset-0 h-full w-full"
                  />
                  <img
                    src="/assets/michael/imgGroup.svg"
                    alt=""
                    width={32}
                    height={32}
                    className="absolute"
                    style={{
                      inset: "8.33%",
                      width: "83.34%",
                      height: "83.34%",
                    }}
                  />
                </>
              )}
            </button>

            {/* Tactile Vintage Volume Control */}
            <div
              className="flex flex-1 items-center gap-1.5 rounded-full border border-[#bebbb4] bg-[#d3d0c8] px-2 py-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                id="mute-btn"
                type="button"
                onClick={toggleMute}
                aria-label={muted || effectiveVol === 0 ? "Unmute" : "Mute"}
                title={`Volume: ${Math.round(effectiveVol * 100)}%`}
                className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[#222] transition hover:scale-110"
              >
                {muted || effectiveVol === 0 ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    {effectiveVol > 0.5 && (
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    )}
                  </svg>
                )}
              </button>

              <div
                id="volume-slider"
                ref={volSliderRef}
                aria-label="Volume control"
                className={`relative h-[16px] flex-1 touch-none ${
                  draggingVol ? "cursor-grabbing" : "cursor-pointer"
                }`}
                onPointerDown={(e) => {
                  setDraggingVol(true);
                  (e.currentTarget as HTMLElement).setPointerCapture(
                    e.pointerId
                  );
                  setVolume(calcSliderPct(e, volSliderRef.current, 16));
                }}
                onPointerMove={(e) => {
                  if (draggingVol) {
                    setVolume(calcSliderPct(e, volSliderRef.current, 16));
                  }
                }}
                onPointerUp={() => setDraggingVol(false)}
              >
                <div className="absolute inset-x-0 top-[4px] h-[8px] overflow-hidden rounded-full bg-[#686360] shadow-[0_1px_1px_0_#ededed] after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_-1px_2px_0_rgba(0,0,0,0.25),inset_2px_2px_2px_0_rgba(0,0,0,0.45)] after:content-['']">
                  <div
                    className={`absolute left-0 top-0 h-full bg-[var(--gold)] ${
                      draggingVol
                        ? ""
                        : "transition-[width] duration-[100ms] ease-linear"
                    }`}
                    style={{ width: volBarWidth }}
                  />
                </div>
                <div
                  className={`absolute top-0 flex items-center justify-center rounded-full border border-[#e4e5e5] shadow-[1px_2px_3px_0_rgba(0,0,0,0.3)] ${
                    draggingVol
                      ? ""
                      : "transition-[left] duration-[100ms] ease-linear"
                  }`}
                  style={{
                    left: volKnobLeft,
                    width: "16px",
                    height: "16px",
                    background:
                      "radial-gradient(circle at 50% 50%, #f6f4f5 0%, #caccc9 100%)",
                  }}
                >
                  <span
                    className="h-[5px] w-[5px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(150deg, #ffffff 15.95%, #8d8b8f 70.17%)",
                    }}
                  />
                </div>
              </div>

              <span className="w-[26px] text-right font-jetbrains-mono text-[8.5px] font-medium text-[#1b1b1b]">
                {Math.round(effectiveVol * 100)}%
              </span>
            </div>
          </div>
        </div>

        <RecorderDisk playing={playing} />
      </div>

      {error && (
        <p className="recorder-error" role="status">
          {error}
        </p>
      )}
    </>
  );
}

/* ---------------- Contact Cloud Background ---------------- */
function ContactCloudBackground({
  night,
}: {
  night: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const skyTopColor = night ? "#07172f" : "#436f95";
  const skyBottomColor = night ? "#1b3354" : "#88b2ce";

  return (
    <div
      ref={ref}
      className="h-full w-full"
      style={{
        background: `linear-gradient(${skyTopColor}, ${skyBottomColor})`,
      }}
    >
      {visible && (
        <CloudShader
          speed={0.18}
          count={3}
          cloudColor={night ? "#4b6080" : "#f5f0e7"}
          skyTopColor={skyTopColor}
          skyBottomColor={skyBottomColor}
          sunGlow={night ? 0.015 : 0.08}
        />
      )}
    </div>
  );
}

/* ---------------- Project Card Visual Mock & Screenshot Scene ---------------- */
function ProjectVisualScene({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  if (index === 0) {
    // Featured wide window frame (Dapute)
    return (
      <div className="forma-window" aria-hidden="true">
        <aside className="forma-sidebar">
          <b className="mock-brand">
            d<span>apute</span>
          </b>
          <span className="mock-nav active">◈ Signature Catalog</span>
          <span className="mock-nav">▦ Hampers &amp; Bakery</span>
          <span className="mock-nav">◷ Order Ledger</span>
          <span className="mock-nav">✧ Biteship &amp; Midtrans</span>
          <div className="mock-avatar">
            MA <span>Artisan E-Commerce</span>
          </div>
        </aside>
        <div className="forma-main !p-3">
          <div className="mock-topline !pb-2">
            <span>https://dapute.com — Laravel 13 · Livewire 3 · Supabase</span>
            <span>⌕   ◉</span>
          </div>
          <div className="relative mt-2 h-[290px] w-full overflow-hidden rounded-lg border border-black/10 bg-[#f4fbf7]">
            <img
              src={project.previewImages[0]?.url || project.image}
              alt={project.title}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Peach scene (Flexy Footwear)
    return (
      <div className="solace-scene" aria-hidden="true">
        <span className="solace-word">
          step into
          <br />
          <i>your style.</i>
        </span>
        <div
          className="orbit-window"
          style={{
            background: "#0d0d10",
            top: "86px",
            left: "12%",
            width: "82%",
            padding: "12px",
            transform: "rotate(4deg)",
          }}
        >
          <div className="orbit-top !mb-2">
            <b>FLEXY •</b>
            <span>Footwear Archive &amp; Admin Console</span>
            <i>MongoDB · JWT</i>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/15">
            <img
              src={project.previewImages[0]?.url || project.image}
              alt={project.title}
              className="h-[195px] w-full object-cover object-top"
            />
          </div>
        </div>
        <span className="solace-spark">✳</span>
      </div>
    );
  }

  // Blue scene (Pay&Go POS)
  return (
    <div
      className="orbit-window"
      aria-hidden="true"
      style={{
        background: "#13261b",
        top: "78px",
        left: "9%",
        width: "84%",
        padding: "14px",
      }}
    >
      <div className="orbit-top !mb-2">
        <b>◉ Pay&amp;Go</b>
        <span>Smart POS &amp; Live QR Scanner</span>
        <i>Laravel · POS</i>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/15 bg-white">
        <img
          src={project.previewImages[1]?.url || project.previewImages[0]?.url || project.image}
          alt={project.title}
          className="h-[210px] w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

/* ---------------- Main Portfolio Component ---------------- */
export default function MichaelPortfolio() {
  const { night, toggle: toggleTheme } = useMichaelTheme();
  const {
    playing,
    pct,
    duration,
    volume,
    muted,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
  } = useMichaelMusic();
  const reduced = useMichaelReducedMotion();

  // Navbar & iPhone Spotify Dynamic Island states
  const [collapsed, setCollapsed] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement | null>(null);
  const islandRef = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef(0);

  const effectiveVol = muted ? 0 : volume;

  // Close expanded Dynamic Island when clicking outside
  useEffect(() => {
    if (!islandExpanded) return;
    function onDocClick(e: MouseEvent) {
      if (
        islandRef.current &&
        !islandRef.current.contains(e.target as Node)
      ) {
        setIslandExpanded(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [islandExpanded]);

  // Hero scroll scale refs
  const heroRef = useRef<HTMLElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);

  // Project dialog state
  const projectDialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(
    PROJECTS[0]
  );
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);

  // Certificate dialog state
  const certDialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem>(
    CERTIFICATES_DATA[0]
  );

  // Close mobile dialog on desktop resize
  useEffect(() => {
    const mq = window.matchMedia(
      "(max-width: 1100px), (max-height: 480px) and (orientation: landscape)"
    );
    const onChange = () => {
      if (!mq.matches) mobileDialogRef.current?.close();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Navbar scroll morph & light/dark detection
  useEffect(() => {
    let ticking = false;
    function updateNav() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const firstLight = document.getElementById("about");
        const contactSection = document.getElementById("contact");
        setOnLight(
          Boolean(
            firstLight &&
              firstLight.getBoundingClientRect().top <= 90 &&
              (!contactSection ||
                contactSection.getBoundingClientRect().top > 90)
          )
        );
        setCollapsed((prev) =>
          (y > 50 && y > lastScrollY.current) ||
          (!(y < lastScrollY.current) && prev)
        );
        lastScrollY.current = y;
        ticking = false;
      });
    }
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);
    updateNav();
    return () => {
      window.removeEventListener("scroll", updateNav);
      window.removeEventListener("resize", updateNav);
    };
  }, []);

  // Hero scale on scroll
  useEffect(() => {
    const heroEl = heroRef.current;
    const contentEl = heroContentRef.current;
    if (!heroEl || !contentEl) return;
    const mq = window.matchMedia(
      "(max-width: 800px), (max-height: 480px) and (orientation: landscape)"
    );
    let heroH = 0;
    let lastTransform: string | null = null;
    let rafId = 0;

    function updateScale() {
      if (!heroEl || !contentEl) return;
      if (mq.matches) {
        contentEl.style.transform = "none";
        lastTransform = null;
        return;
      }
      if (!heroH) heroH = heroEl.offsetHeight;
      const progress =
        1 -
        Math.pow(
          1 - Math.min(Math.max(window.scrollY / (0.8 * heroH), 0), 1),
          3
        );
      const nextTransform = `scale(${(1 - 0.05 * progress).toFixed(4)})`;
      if (nextTransform !== lastTransform) {
        contentEl.style.transform = nextTransform;
        lastTransform = nextTransform;
      }
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          updateScale();
        });
      }
    }

    function onResize() {
      heroH = 0;
      onScroll();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    updateScale();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const openProjectModal = (proj: ProjectItem) => {
    setSelectedProject(proj);
    setActivePreviewIdx(0);
    projectDialogRef.current?.showModal();
  };

  const openCertModal = (cert: CertificateItem) => {
    setSelectedCert(cert);
    certDialogRef.current?.showModal();
  };

  return (
    <>
      {/* ==================== MAIN NAVIGATION ==================== */}
      <nav
        aria-label="Main navigation"
        className={`nav-on-dark ${
          onLight && !night ? "nav-on-light" : ""
        } fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[60px] pt-6 max-[820px]:px-5`}
      >
        <div className="flex w-[160px] items-center gap-2 text-[15px] leading-[1.358] text-[var(--cream-text)] transition-colors duration-350">
          <img
            src="/assets/michael/imgVector.svg"
            alt=""
            width={14}
            height={20}
            className="brightness-0 invert"
          />
          <span className="whitespace-nowrap tracking-tight">
            JAKARTA, ID
          </span>
        </div>

        {/* ==================== iPHONE SPOTIFY DYNAMIC ISLAND / NAV PILL ==================== */}
        <div ref={islandRef} className="relative flex flex-col items-center">
          <div
            onClick={() => {
              if (collapsed) setIslandExpanded((prev) => !prev);
            }}
            className={`nav-pill flex h-14 max-w-[760px] items-center rounded-full border border-white/40 px-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_2px_4px_rgba(255,255,255,0.22)] backdrop-blur-xl transition-all duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              collapsed
                ? "cursor-pointer gap-3 !bg-[#0a0d16]/90 !border-white/20 hover:scale-[1.02]"
                : "gap-[38px]"
            }`}
          >
            {/* Left Avatar (at top) OR Spotify Album Cover (in Dynamic Island mode) */}
            <div className="flex flex-shrink-0 items-center">
              {collapsed ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIslandExpanded((prev) => !prev);
                  }}
                  aria-label="Expand Music Dynamic Island"
                  className="relative block h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-md transition-transform duration-200 hover:scale-105"
                >
                  <img
                    src="/assets/about-you-cover.jpg"
                    alt="About You — The 1975"
                    className="h-full w-full object-cover"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIslandExpanded((prev) => !prev)}
                  title="Open Music Dynamic Island"
                  aria-label="Open Music Dynamic Island"
                  className="relative block h-10 w-10 flex-shrink-0 overflow-hidden rounded-full transition-transform duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.06] active:scale-95"
                >
                  <img
                    src="/assets/michael-andre-batik.jpg"
                    alt="Michael Andre Antoro"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "50% 22%" }}
                  />
                </button>
              )}
            </div>

            {/* Compact iPhone Spotify Dynamic Island Content (Song Title + Equalizer + Play/Pause) */}
            <div
              className={`island-compact-music flex items-center gap-3 overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin-left] duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                collapsed
                  ? "-ml-0 max-w-[290px] opacity-100"
                  : "-ml-[38px] max-w-0 opacity-0"
              }`}
            >
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-[13px] font-semibold tracking-tight text-white">
                  About You
                </span>
                <span className="truncate text-[10.5px] text-white/65">
                  The 1975
                </span>
              </div>

              {/* Animated iPhone Spotify Equalizer Bars */}
              <div
                className="ml-1 flex h-4 items-end gap-[2.5px]"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((bar) => (
                  <span
                    key={bar}
                    className="w-[2.5px] rounded-full bg-[#1DB954] transition-all duration-300"
                    style={{
                      height: playing ? undefined : "4px",
                      animation: playing
                        ? `spotify-eq 0.85s ease-in-out ${
                            bar * 0.14
                          }s infinite alternate`
                        : "none",
                    }}
                  />
                ))}
              </div>

              {/* Quick Play / Pause Button inside Compact Pill */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={playing ? "Pause music" : "Play music"}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#1DB954] hover:text-black active:scale-90"
              >
                {playing ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 translate-x-[0.5px]"
                    fill="currentColor"
                  >
                    <path d="M7 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Full Navigation Links (When at top / not collapsed) */}
            <div
              className={`nav-links-group flex flex-shrink-0 items-center gap-3 overflow-visible transition-[max-width,opacity] duration-450 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                collapsed
                  ? "max-w-0 overflow-hidden opacity-0 pointer-events-none"
                  : "max-w-[680px] opacity-100"
              }`}
            >
              <a
                href="#about"
                className="nav-link whitespace-nowrap rounded-full border border-transparent px-[10px] py-2 text-[15px] text-white/75 transition-colors hover:border-white"
              >
                About Me
              </a>
              <a
                href="#certificates"
                className="nav-link whitespace-nowrap rounded-full border border-transparent px-[10px] py-2 text-[15px] text-white/75 transition-colors hover:border-white"
              >
                Certificate
              </a>
              <a
                href="#work"
                className="nav-link whitespace-nowrap rounded-full border border-transparent px-[10px] py-2 text-[15px] text-white/75 transition-colors hover:border-white"
              >
                Project
              </a>
              <a
                href="#contact"
                className="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[15px] text-black transition-[transform,box-shadow] duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03] hover:shadow-[0_4px_12px_-4px_rgba(30,58,95,0.4)] active:scale-[0.97]"
              >
                <img
                  src="/assets/michael/imgEmail.svg"
                  alt=""
                  width={22}
                  height={22}
                />
                Work with me
              </a>
            </div>
          </div>

          {/* Expanded iPhone Spotify Dynamic Island Popover Card */}
          {islandExpanded && (
            <div className="mt-2.5 w-[330px] sm:w-[360px] rounded-[32px] border border-white/20 bg-[#0a0d16]/95 p-4 text-white shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-all duration-300">
              {/* Top Row: Album Art + Track Info + Live Waveform */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/assets/about-you-cover.jpg"
                    alt="About You — The 1975"
                    className="h-13 w-13 flex-shrink-0 rounded-2xl border border-white/15 object-cover shadow-lg"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-semibold tracking-tight text-white">
                      About You
                    </p>
                    <p className="truncate text-xs text-white/65">The 1975</p>
                  </div>
                </div>

                {/* Live Equalizer Waveform */}
                <div className="flex h-6 items-end gap-[3px] pr-1">
                  {[0, 1, 2, 3, 4, 5].map((bar) => (
                    <span
                      key={bar}
                      className="w-[3px] rounded-full bg-[#1DB954]"
                      style={{
                        height: playing ? undefined : "5px",
                        animation: playing
                          ? `spotify-eq 0.8s ease-in-out ${
                              bar * 0.12
                            }s infinite alternate`
                          : "none",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Scrubbing Progress Bar */}
              <div className="mt-3.5">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.002}
                  value={pct}
                  onChange={(e) => seek(Number(e.target.value))}
                  aria-label="Seek music progress"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#1DB954]"
                />
                <div className="mt-1 flex justify-between font-jetbrains-mono text-[10px] text-white/60">
                  <span>{formatTime(pct * duration)}</span>
                  <span>
                    -{formatTime(Math.max(0, (duration || 326) * (1 - pct)))}
                  </span>
                </div>
              </div>

              {/* Playback Controls Row */}
              <div className="mt-2 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() =>
                    seek(
                      duration
                        ? Math.max(0, (pct * duration - 10) / duration)
                        : 0
                    )
                  }
                  aria-label="Rewind 10 seconds"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white active:scale-90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                  >
                    <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause" : "Play"}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 hover:bg-[#1DB954] active:scale-95"
                >
                  {playing ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="currentColor"
                    >
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 translate-x-0.5"
                      fill="currentColor"
                    >
                      <path d="M7 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    seek(
                      duration
                        ? Math.min(1, (pct * duration + 10) / duration)
                        : 0
                    )
                  }
                  aria-label="Forward 10 seconds"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white active:scale-90"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="currentColor"
                  >
                    <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z" />
                  </svg>
                </button>
              </div>

              {/* Volume Control Slider Row */}
              <div className="mt-3.5 flex items-center gap-2.5 rounded-2xl bg-white/[0.07] px-3 py-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted || effectiveVol === 0 ? "Unmute" : "Mute"}
                  className="text-white/70 transition hover:text-white"
                >
                  {muted || effectiveVol === 0 ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={effectiveVol}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume slider"
                  className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#1DB954]"
                />

                <span className="w-8 text-right font-jetbrains-mono text-[10px] text-white/75">
                  {Math.round(effectiveVol * 100)}%
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex w-[160px] flex-shrink-0 items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play music"
            title="About You — The 1975"
            className="flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-[var(--c-navy,#0c1b42)]/0 text-white/75 shadow-[inset_0_1px_3px_rgba(0,0,0,0.10)] transition-transform hover:scale-[1.06] active:scale-[0.94]"
            style={{ background: "transparent" }}
          >
            <svg
              viewBox="0 0 40 40"
              fill="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M-20 20 C -17.5 11.1 -12.5 11.1 -10 20 C -7.5 28.9 -2.5 28.9 0 20 C 2.5 11.1 7.5 11.1 10 20 C 12.5 28.9 17.5 28.9 20 20 C 22.5 11.1 27.5 11.1 30 20 C 32.5 28.9 37.5 28.9 40 20"
                stroke="currentColor"
                strokeWidth={1.3}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  transform: playing ? "scaleY(0.85)" : "scaleY(0.08)",
                  transformBox: "view-box",
                  transformOrigin: "20px 20px",
                  transition: "transform 350ms ease",
                  animation: playing
                    ? "music-wave-slide 1.2s linear infinite"
                    : "none",
                }}
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle day / night theme"
            aria-pressed={night}
            className="relative h-[34px] w-[34px] overflow-hidden rounded-full border border-white/20 shadow-[inset_0_1px_3px_rgba(0,0,0,0.10)] transition-transform hover:scale-[1.06] active:scale-[0.94]"
            style={{ background: night ? "#0c1b42" : "#fff" }}
          >
            <svg
              viewBox="0 0 24 24"
              className="absolute left-1/2 top-1/2 h-[22px] w-[22px] text-[#f5a623] transition-transform duration-500"
              style={{
                transform: night
                  ? "translate(-50%, 120%)"
                  : "translate(-50%, -50%)",
                transitionTimingFunction: "cubic-bezier(0.34,1.4,0.5,1)",
              }}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" fill="currentColor" />
              <g fill="currentColor">
                <circle cx="12" cy="3.6" r="1.15" />
                <circle cx="12" cy="20.4" r="1.15" />
                <circle cx="3.6" cy="12" r="1.15" />
                <circle cx="20.4" cy="12" r="1.15" />
                <circle cx="6.1" cy="6.1" r="1.15" />
                <circle cx="17.9" cy="6.1" r="1.15" />
                <circle cx="6.1" cy="17.9" r="1.15" />
                <circle cx="17.9" cy="17.9" r="1.15" />
              </g>
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="absolute left-1/2 top-1/2 h-5 w-5 text-[#f2ead6] transition-transform duration-500"
              style={{
                transform: night
                  ? "translate(-50%, -50%)"
                  : "translate(-50%, -220%)",
                transitionTimingFunction: "cubic-bezier(0.34,1.4,0.5,1)",
              }}
              aria-hidden="true"
            >
              <path
                d="M20 14.2A8 8 0 1 1 10.3 4.2a6.4 6.4 0 0 0 9.7 10z"
                fill="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              mobileDialogRef.current?.showModal();
              setMobileOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 8h14M5 16h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* ==================== MOBILE NAVIGATION DIALOG ==================== */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-navigation"
        className="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) mobileDialogRef.current?.close();
        }}
      >
        <div className="mobile-menu-header">
          <span id="mobile-menu-title">A LITTLE EXPLORING</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => mobileDialogRef.current?.close()}
          >
            ×
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          <a
            href="#about"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <span>
              <small>01</small>About Me
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#certificates"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <span>
              <small>02</small>Certificate
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#work"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <span>
              <small>03</small>Project
            </span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#contact"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <span>
              <small>04</small>Let’s talk
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="mobile-menu-footer">
          <span>
            <i /> Available for work
          </span>
          <span>UNTAR · SEM 5 · IPK 3.30/4.00</span>
        </div>
      </dialog>

      {/* ==================== HERO SECTION ==================== */}
      <section
        ref={heroRef}
        className="hero sticky top-0 z-[1] h-screen overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 1000px 1340px at 68.65% 23.5%, var(--hero-from) 0%, var(--hero-to) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <CloudShader
            occludedBy="#about"
            speed={0.35}
            count={5}
            cloudColor={night ? "#526583" : "#fff9f1"}
            skyTopColor={night ? "#031835" : "#5788b3"}
            skyBottomColor={night ? "#1f3b6d" : "#71b7f4"}
            sunGlow={night ? 0.025 : 0.18}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#031835]/10 to-[#031835]/25" />
        </div>

        <div className="hero-stars" aria-hidden="true" />
        <div
          className="hero-meteor"
          aria-hidden="true"
          style={
            {
              "--m-top": "18%",
              "--m-angle": "14deg",
              "--m-len": "200px",
              "--m-travel": "1600px",
            } as React.CSSProperties
          }
        />
        <div
          className="hero-noise pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "url('/assets/michael/imgNoiseTexture.webp')",
            backgroundSize: "512px 512px",
            opacity: 0.1,
          }}
          aria-hidden="true"
        />

        <div
          ref={heroContentRef}
          id="hero-content"
          className="absolute inset-0 origin-center will-change-transform"
        >
          <img
            src="/assets/michael/sun.svg"
            width={726}
            height={726}
            alt=""
            aria-hidden="true"
            className="sun-group pointer-events-none absolute z-[2] h-auto"
            style={{
              width: "var(--sun-w)",
              top: "calc(var(--sun-w) * -0.256087)",
              right: "calc(var(--sun-w) * -0.171192)",
            }}
          />
          <div className="moon-group" aria-hidden="true">
            <span className="moon-glow" />
            <img
              src="/assets/michael/moon.svg"
              alt=""
              width={195}
              height={195}
              className="moon-disc"
            />
          </div>

          <div className="hero-composition">
            <div className="hero-copy">
              <p className="hero-eyebrow flex items-center justify-center font-jetbrains-mono uppercase text-white">
                Information Technology · Universitas Tarumanagara
              </p>
              <h1 className="hero-heading">
                <span className="sr-only">
                  Hello, I&apos;m Michael Andre Antoro — Information Technology
                  Student at Universitas Tarumanagara (Semester 5, IPK 3.30/4.00)
                </span>
                <span className="h-line multidisciplinary font-serif-display text-[var(--cream-text)]">
                  <HoverLetters text="Hello, I'm" />
                </span>
                <span className="hero-heading-second">
                  <span className="h-line designer whitespace-nowrap font-serif-display font-normal text-[var(--cream-text)]">
                    <HoverLetters text="Michael Andre Antoro" />
                  </span>
                </span>
              </h1>
            </div>

            <div className="hero-radio-scene">
              <div className="recorder-wrap">
                <TapeRecorder />
              </div>
              <p className="hero-radio-note">
                About You — The 1975 · A little music, while you explore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 01: ABOUT ME ==================== */}
      <section
        id="about"
        className="about-section"
        aria-labelledby="about-title"
        style={{ borderRadius: "44px 44px 0 0", paddingTop: "72px" }}
      >
        <div className="about-inner">
          <div className="about-story">
            <motion.div
              className="about-photo-scene"
              initial={!reduced ? { opacity: 0, y: 24 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <span className="about-doodle" aria-hidden="true">
                ✳
              </span>
              <figure className="about-polaroid">
                <span className="polaroid-tape" aria-hidden="true" />
                <div className="polaroid-image">
                  <img
                    src="/assets/michael-andre-batik.jpg"
                    alt="Michael Andre Antoro"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "center 22%" }}
                  />
                </div>
                <figcaption>
                  Hi, I’m Michael <span aria-hidden="true">☺</span>
                </figcaption>
              </figure>
              <span className="about-photo-note">
                a face behind the work <span aria-hidden="true">↗</span>
              </span>
            </motion.div>

            <motion.div
              className="about-copy"
              initial={!reduced ? { opacity: 0, y: 24 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 id="about-title">
                Michael Andre
                <br />
                <span>Antoro.</span>
              </h2>
              <p className="about-lead">
                Mahasiswa aktif <strong>Semester 5</strong> Program Studi{" "}
                <strong>Information Technology</strong> di{" "}
                <strong>Universitas Tarumanagara (UNTAR)</strong> dengan
                pencapaian akademik <strong>IPK 3.30 / 4.00</strong>.
              </p>
              <p className="about-body">
                Saya menggabungkan fondasi keilmuan teknologi informasi,
                pemikiran produk, dan rekayasa perangkat lunak full-stack untuk
                membangun aplikasi web yang terstruktur, estetis, dan siap
                digunakan di dunia nyata—mulai dari platform e-commerce
                terintegrasi payment gateway &amp; logistik hingga sistem Point
                of Sale (POS) pintar.
              </p>
            </motion.div>
          </div>

          <div className="about-strengths">
            {ABOUT_STRENGTHS.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={!reduced ? { opacity: 0, y: 18 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 * idx }}
              >
                <div className="strength-top">
                  <span className="strength-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 02: CERTIFICATE ==================== */}
      <section
        id="certificates"
        className="selected-work"
        aria-labelledby="cert-title"
        style={{ borderRadius: 0, paddingTop: "68px" }}
      >
        <div className="work-inner">
          <header className="work-heading">
            <h2 id="cert-title">
              Verified craft.
              <br />
              <span>Continuous growth.</span>
            </h2>
            <div>
              <p>
                Sertifikasi kompetensi profesional, akademik, dan organisasi
                <br className="hidden sm:block" /> selama menempuh studi
                Information Technology di Universitas Tarumanagara.
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATES_DATA.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={!reduced ? { opacity: 0, y: 26 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              >
                <CometCard rotateDepth={4} translateDepth={3}>
                  <button
                    type="button"
                    onClick={() => openCertModal(cert)}
                    className={`project-preview ${cert.color} !h-[260px]`}
                    aria-label={`View certificate ${cert.title}`}
                  >
                    <div className="project-preview-top !top-4 !left-5 !right-5">
                      <span>
                        {cert.number} / {cert.issuer}
                      </span>
                      <span className="project-preview-badge">{cert.date}</span>
                    </div>

                    <div className="absolute inset-x-5 top-12 bottom-5 overflow-hidden rounded-xl border border-black/10 bg-white shadow-lg transition-transform duration-300 hover:scale-[1.02]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full object-contain p-1.5"
                      />
                    </div>

                    <span
                      className="project-open !bottom-3 !right-3 !h-9 !w-9 !text-lg"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </button>
                </CometCard>

                <div className="project-caption !items-start !pt-3.5">
                  <div>
                    <span className="project-category">
                      {cert.issuer} · {cert.date}
                    </span>
                    <h3 className="!mt-1 !text-[18px] !leading-snug">
                      <button
                        type="button"
                        onClick={() => openCertModal(cert)}
                        className="text-left"
                      >
                        {cert.title} <span>↗</span>
                      </button>
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Full-Screen Certificate Modal Dialog */}
        <dialog
          ref={certDialogRef}
          className="project-dialog !fixed !inset-0 !m-0 !h-dvh !w-screen !max-h-none !max-w-none !rounded-none !p-0"
          aria-labelledby="cert-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) certDialogRef.current?.close();
          }}
        >
          <div className="relative flex min-h-dvh w-full flex-col justify-center px-6 py-10 sm:px-14 lg:px-20">
            <button
              className="dialog-close !fixed !top-6 !right-6 z-20 flex !h-11 !w-11 items-center justify-center transition hover:scale-105"
              type="button"
              onClick={() => certDialogRef.current?.close()}
              aria-label="Close certificate details"
            >
              ×
            </button>

            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left / Main: Full Uncropped Certificate Image */}
              <div
                className={`dialog-preview ${selectedCert.color} !h-auto flex items-center justify-center rounded-2xl p-4 sm:p-6 lg:col-span-7`}
              >
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[74dvh] w-full rounded-xl object-contain shadow-xl"
                />
              </div>

              {/* Right: Certificate Title, Description & Skills */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <span className="project-category">
                  CERTIFICATE {selectedCert.number} / {selectedCert.issuer} ·{" "}
                  {selectedCert.date}
                </span>
                <h2
                  id="cert-dialog-title"
                  className="mt-2 font-serif-display text-3xl leading-tight sm:text-4xl"
                >
                  {selectedCert.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed opacity-85 sm:text-base">
                  {selectedCert.description}
                </p>

                <div className="dialog-role">
                  <span>COMPETENCIES &amp; SKILLS</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedCert.skills.map((sk) => (
                      <span
                        key={sk}
                        className="rounded-full border border-current/20 px-3 py-1 font-jetbrains-mono text-[10px]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      </section>

      {/* ==================== SECTION 03: PROJECT (SELECTED WORK) ==================== */}
      <section
        id="work"
        className="selected-work"
        aria-labelledby="work-title"
        style={{ borderRadius: 0 }}
      >
        <div className="work-inner">
          <header className="work-heading">
            <h2 id="work-title">
              Thoughtfully made.
              <br />
              <span>Purposefully built.</span>
            </h2>
            <div>
              <p>
                A little strategy, a lot of curiosity.
                <br /> Turning complex ideas into web applications
                <br className="hidden sm:block" /> that feel simple, useful, and
                human.
              </p>
            </div>
          </header>

          <div className="work-grid">
            {PROJECTS.map((proj, idx) => {
              const colorClass =
                idx === 0 ? "lavender" : idx === 1 ? "peach" : "blue";

              return (
                <motion.article
                  key={proj.id}
                  className={idx === 0 ? "work-featured" : ""}
                  initial={!reduced ? { opacity: 0, y: 32 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx === 2 ? 0.1 : 0 }}
                >
                  <CometCard>
                    <button
                      type="button"
                      className={`project-preview ${colorClass}`}
                      onClick={() => openProjectModal(proj)}
                      aria-label={`Explore ${proj.title} project`}
                    >
                      <div className="project-preview-top">
                        <span>
                          0{idx + 1} / {proj.title.toUpperCase()}
                        </span>
                        <span className="project-preview-badge">
                          {proj.year}
                        </span>
                      </div>

                      <ProjectVisualScene project={proj} index={idx} />

                      <span className="project-open" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </CometCard>

                  <div className="project-caption">
                    <div>
                      <h3>
                        <button
                          type="button"
                          onClick={() => openProjectModal(proj)}
                        >
                          {proj.title} <span>↗</span>
                        </button>
                      </h3>
                      <p>{proj.description}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Project Detail Modal Dialog (Michael Style + Full Screenshot Switcher + GitHub Link) */}
        <dialog
          ref={projectDialogRef}
          className="project-dialog"
          aria-labelledby="project-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) projectDialogRef.current?.close();
          }}
        >
          <div className="dialog-content">
            <button
              className="dialog-close"
              type="button"
              onClick={() => projectDialogRef.current?.close()}
              aria-label="Close project details"
            >
              ×
            </button>
            <span className="project-category">
              {selectedProject.year} /{" "}
              {selectedProject.subtitle.toUpperCase()}
            </span>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="project-dialog-title">{selectedProject.title}</h2>
              <div className="flex items-center gap-2.5">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#17201c] px-4 py-2 font-jetbrains-mono text-[11px] tracking-wider text-[#fff9f1] uppercase transition hover:opacity-90"
                >
                  <span>Github ↗</span>
                </a>
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 font-jetbrains-mono text-[11px] tracking-wider uppercase transition hover:bg-black/5"
                >
                  <span>Full Page ↗</span>
                </Link>
              </div>
            </div>
            <p className="dialog-summary">{selectedProject.description}</p>

            {/* Full Uncropped Interactive Screenshot Preview */}
            <div className="overflow-hidden rounded-2xl border border-black/15 bg-[#111c36]">
              <img
                src={
                  selectedProject.previewImages[activePreviewIdx]?.url ||
                  selectedProject.image
                }
                alt={
                  selectedProject.previewImages[activePreviewIdx]?.caption ||
                  selectedProject.title
                }
                className="block h-auto w-full object-contain"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0c1528] px-4 py-2.5 text-xs text-[#fff9f1]">
                <span className="truncate">
                  {activePreviewIdx + 1} /{" "}
                  {selectedProject.previewImages.length} —{" "}
                  {selectedProject.previewImages[activePreviewIdx]?.caption}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePreviewIdx(
                        (prev) =>
                          (prev - 1 + selectedProject.previewImages.length) %
                          selectedProject.previewImages.length
                      )
                    }
                    className="rounded-full border border-white/20 px-2.5 py-0.5 hover:bg-white/10"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePreviewIdx(
                        (prev) =>
                          (prev + 1) % selectedProject.previewImages.length
                      )
                    }
                    className="rounded-full border border-white/20 px-2.5 py-0.5 hover:bg-white/10"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {selectedProject.previewImages.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {selectedProject.previewImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActivePreviewIdx(i)}
                    className={`overflow-hidden rounded-lg border transition ${
                      i === activePreviewIdx
                        ? "border-[#fc9073] ring-2 ring-[#fc9073]/50"
                        : "border-black/15 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="block h-auto w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            <h3>Tentang Proyek</h3>
            <p>{selectedProject.longDescription}</p>

            <h3>Fitur Unggulan</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.75]">
              {selectedProject.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>

            <div className="dialog-role">
              <span>TECH STACK &amp; REPOSITORY</span>
              <p>{selectedProject.tags.join(" · ")}</p>
            </div>
          </div>
        </dialog>
      </section>

      {/* ==================== SECTION 04: CONTACT & FOOTER ==================== */}
      <div className="contact-surround">
        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="contact-sky" aria-hidden="true">
            <ContactCloudBackground night={night} />
            <div className="contact-sky-shade" />
          </div>

          <div className="contact-inner">
            <motion.div
              className="contact-main"
              initial={!reduced ? { opacity: 0, y: 24 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <span className="contact-star" aria-hidden="true">
                ✳
              </span>
              <h2 id="contact-title">
                Have something
                <br />
                <em>in mind?</em>
              </h2>
              <p className="contact-description">
                Let’s turn that little spark into something good.
                <br />
                Thoughtful engineering, a curious mind, and room to create.
              </p>

              {/* Minimalist Compact GitHub, CV, and Email Pill Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href="https://github.com/Mikeee636"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fff9f1]/25 bg-[#fff9f1]/10 px-4 py-1.5 text-xs font-normal tracking-wide text-[#fff9f1] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#fff9f1]/60 hover:bg-[#fff9f1] hover:text-[#17201c]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href="/CV_Michael_Andre.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fff9f1]/25 bg-[#fff9f1]/10 px-4 py-1.5 text-xs font-normal tracking-wide text-[#fff9f1] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#fff9f1]/60 hover:bg-[#fff9f1] hover:text-[#17201c]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <span>CV</span>
                </a>

                <a
                  href="mailto:michael.535240080@stu.untar.ac.id"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fff9f1]/25 bg-[#fff9f1]/10 px-4 py-1.5 text-xs font-normal tracking-wide text-[#fff9f1] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#fff9f1]/60 hover:bg-[#fff9f1] hover:text-[#17201c]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>Email</span>
                </a>
              </div>

              <span className="contact-handwritten">
                a little curiosity goes a long way{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </motion.div>
          </div>

          {/* Minimalist Circular Arrow-Only Button at Far Bottom-Right */}
          <a
            href="#"
            aria-label="Back to top"
            title="Back to top"
            className="absolute right-7 bottom-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#fff9f1]/30 bg-[#fff9f1]/10 text-[#fff9f1] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#fff9f1]/70 hover:bg-[#fff9f1] hover:text-[#17201c]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </a>
        </section>
      </div>
    </>
  );
}
