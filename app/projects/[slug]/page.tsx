"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Globe,
  Sparkles,
} from "lucide-react";
import { PROJECTS } from "../../data/projects";
import { useMichaelMusic, useMichaelTheme } from "../../context/MichaelContext";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const project = PROJECTS.find(
    (p) => p.slug.toLowerCase() === slug.toLowerCase()
  );

  const [activePreview, setActivePreview] = useState<number>(0);
  const { night, toggle: toggleTheme } = useMichaelTheme();
  const { playing, togglePlay } = useMichaelMusic();

  if (!project) {
    notFound();
  }

  const totalPreviews = project.previewImages.length;

  const handlePrev = () => {
    setActivePreview((prev) => (prev - 1 + totalPreviews) % totalPreviews);
  };

  const handleNext = () => {
    setActivePreview((prev) => (prev + 1) % totalPreviews);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-clip transition-colors duration-300"
      style={{
        background: night ? "#111c36" : "#fff9f1",
        color: night ? "#fff9f1" : "#17201c",
      }}
    >
      {/* Top Navigation Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          borderColor: night ? "rgba(255,255,255,0.1)" : "rgba(23,32,28,0.12)",
          background: night ? "rgba(17,28,54,0.88)" : "rgba(255,249,241,0.88)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2.5 rounded-full border border-current/20 px-4 py-2 font-jetbrains-mono text-xs tracking-wider uppercase transition hover:bg-[#fc9073] hover:text-[#17201c]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          {/* Quick Project Switcher */}
          <div className="hidden items-center gap-1.5 rounded-full border border-current/15 p-1 sm:flex">
            {PROJECTS.map((item) => {
              const isCurrent = item.slug === project.slug;
              return (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className={`rounded-full px-3.5 py-1 font-jetbrains-mono text-xs tracking-wider uppercase transition ${
                    isCurrent
                      ? "bg-[#fc9073] font-medium text-[#17201c]"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play music"
              title="About You — The 1975"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm transition hover:scale-105"
            >
              {playing ? "Ⅱ" : "♪"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle day / night theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 text-sm transition hover:scale-105"
            >
              {night ? "☾" : "☼"}
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#17201c] px-4 py-2 font-jetbrains-mono text-xs tracking-wider text-[#fff9f1] uppercase transition hover:opacity-90"
              style={
                night
                  ? { background: "#ffda3f", color: "#17201c" }
                  : undefined
              }
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>Github</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-current/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2.5 font-jetbrains-mono text-xs tracking-widest uppercase opacity-75">
              <span className="h-2 w-2 rounded-full bg-[#fc9073]" />
              <span>
                {project.year} {"//"} {project.subtitle}
              </span>
            </div>

            <h1 className="font-serif-display text-5xl tracking-tight sm:text-7xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85 sm:text-base">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-current/20 px-3.5 py-1.5 font-jetbrains-mono text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Full-Resolution Browser Preview Window */}
        <div className="mb-12">
          <div className="overflow-hidden rounded-3xl border border-current/15 bg-[#0c1528] text-[#fff9f1] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111c36] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#fc9073]" />
                <span className="h-3 w-3 rounded-full bg-[#ffda3f]" />
                <span className="h-3 w-3 rounded-full bg-[#8b9d82]" />
              </div>

              <div className="flex items-center gap-2 rounded-full bg-black/30 px-4 py-1 font-jetbrains-mono text-xs text-white/80">
                <Globe className="h-3.5 w-3.5 text-[#fc9073]" />
                <span>https://{project.previewDomain}</span>
              </div>

              <div className="font-jetbrains-mono text-xs text-white/70">
                {activePreview + 1} / {totalPreviews}
              </div>
            </div>

            <div className="relative w-full overflow-hidden bg-[#0a0f1d]">
              <img
                src={project.previewImages[activePreview].url}
                alt={project.previewImages[activePreview].caption}
                className="block h-auto w-full object-contain transition-all duration-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#111c36] px-6 py-4">
              <div>
                <span className="font-jetbrains-mono text-[10px] tracking-widest text-[#fc9073] uppercase">
                  Preview {activePreview + 1} dari {totalPreviews}
                </span>
                <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                  {project.previewImages[activePreview].caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  aria-label="Gambar Sebelumnya"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-[#fc9073] hover:text-[#17201c]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Gambar Selanjutnya"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-[#fc9073] hover:text-[#17201c]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {project.previewImages.map((img, idx) => {
              const isSelected = idx === activePreview;
              return (
                <button
                  key={idx}
                  onClick={() => setActivePreview(idx)}
                  className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#fc9073] ring-2 ring-[#fc9073]/50 scale-[1.02]"
                      : "border-current/15 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="w-full overflow-hidden bg-[#0c1528]">
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="border-t border-current/10 p-2.5">
                    <p className="truncate font-jetbrains-mono text-[11px]">
                      0{idx + 1}. {img.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail Description & Features */}
        <div
          className="space-y-8 rounded-3xl border border-current/15 p-6 sm:p-10"
          style={{
            background: night
              ? "rgba(255,255,255,0.03)"
              : "rgba(238,232,210,0.35)",
          }}
        >
          <div>
            <h2 className="font-serif-display text-3xl">
              Tentang Proyek{" "}
              <span className="text-[#fc9073]">{project.title}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed opacity-85 sm:text-base">
              {project.longDescription}
            </p>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 font-jetbrains-mono text-xs tracking-widest text-[#fc9073] uppercase">
              <Sparkles className="h-4 w-4" />
              <span>Fitur Unggulan</span>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-current/12 p-4 text-sm"
                  style={{
                    background: night
                      ? "rgba(0,0,0,0.25)"
                      : "rgba(255,249,241,0.8)",
                  }}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fc9073]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
