"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "../../data/projects";
import {
  useMichaelReducedMotion,
  useMichaelTheme,
} from "../../context/MichaelContext";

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
  const { night } = useMichaelTheme();
  const reduced = useMichaelReducedMotion();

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
    <main className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 md:pt-36">
      <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.88fr)] lg:gap-14">
        {/* Left Column: Framed Screenshot Carousel (top-aligned & sticky) */}
        <motion.div
          initial={!reduced ? { opacity: 0, y: 24 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:sticky lg:top-28"
        >
          <div className="relative flex w-full items-center justify-center">
            <div
              className="relative mx-auto w-fit max-w-full overflow-hidden border border-current/70 shadow-2xl"
              style={{
                background: night ? "#0b1326" : "#f7f3ea",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePreview}
                  src={project.previewImages[activePreview].url}
                  alt={project.previewImages[activePreview].caption}
                  initial={!reduced ? { opacity: 0, scale: 0.985 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={!reduced ? { opacity: 0, scale: 0.985 } : undefined}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="block max-h-[380px] w-auto max-w-full object-contain sm:max-h-[460px]"
                />
              </AnimatePresence>
            </div>

            {totalPreviews > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:bg-black/80 active:scale-90 sm:left-2 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-1.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:bg-black/80 active:scale-90 sm:right-2 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Indicators & Counter */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="w-12" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-center gap-2">
              {project.previewImages.map((img, idx) => {
                const isSelected = idx === activePreview;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePreview(idx)}
                    aria-label={`View preview ${idx + 1}: ${img.caption}`}
                    className={`h-2 rounded-full transition-all duration-200 active:scale-90 ${
                      isSelected
                        ? "w-6 bg-[#c84b31]"
                        : "w-2 bg-current/25 hover:bg-current/50"
                    }`}
                  />
                );
              })}
            </div>
            <div className="w-12 text-right font-jetbrains-mono text-xs tabular-nums opacity-70">
              {activePreview + 1} / {totalPreviews}
            </div>
          </div>

          <p className="mt-2 text-center font-jetbrains-mono text-xs opacity-65">
            {project.previewImages[activePreview].caption}
          </p>
        </motion.div>

        {/* Right Column: Title, Summary, Stack, GitHub & Long Description */}
        <motion.div
          initial={!reduced ? { opacity: 0, y: 24 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed opacity-85">
              {project.description}
            </p>
          </div>

          {/* STACK Row */}
          <div className="border-y border-current/20 py-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
              <span className="w-24 shrink-0 font-jetbrains-mono text-xs tracking-widest uppercase opacity-60">
                STACK
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-jetbrains-mono text-xs tracking-wider uppercase">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* GITHUB REPOSITORY Link */}
          <div>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-jetbrains-mono text-xs font-medium tracking-widest uppercase transition hover:text-[#fc9073]"
            >
              <span>GITHUB REPOSITORY</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Detailed Narrative */}
          <div className="space-y-4 pt-2 text-sm leading-relaxed opacity-85 sm:text-base">
            <p>{project.longDescription}</p>
          </div>

          {/* Key Features */}
          {project.features.length > 0 && (
            <div className="border-t border-current/15 pt-5">
              <p className="mb-3 font-jetbrains-mono text-xs tracking-widest uppercase opacity-60">
                KEY FEATURES
              </p>
              <ul className="space-y-2">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed opacity-85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fc9073]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
