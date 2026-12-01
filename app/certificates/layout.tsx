"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { CERTIFICATES_DATA } from "../data/certificates";
import {
  useMichaelReducedMotion,
  useMichaelTheme,
} from "../context/MichaelContext";

export default function CertificatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams<{ id?: string }>();
  const activeId =
    typeof params?.id === "string" ? params.id.toLowerCase() : "";

  const { night } = useMichaelTheme();
  const reduced = useMichaelReducedMotion();

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-300"
      style={{
        background: night
          ? "linear-gradient(180deg, #0b1838 0%, #111c36 45%, #0d162c 100%)"
          : "#fff9f1",
        color: night ? "#fff9f1" : "#17201c",
      }}
    >
      {/* Subtle Starfield Overlay in Night Mode */}
      {night && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-65"
          style={{
            backgroundImage: "url(/assets/michael/hero-stars-tile.webp)",
            backgroundSize: "520px 520px",
            backgroundRepeat: "repeat",
          }}
        />
      )}

      {/* ==================== PERSISTENT TOP BAR + CERTIFICATE SWITCHER PILL ==================== */}
      <nav
        aria-label="Certificate navigation"
        className={`${
          !night ? "nav-on-light" : "nav-on-dark"
        } fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[60px] pt-6 max-[820px]:px-5`}
      >
        {/* Left: Back Button */}
        <div className="flex w-[160px] flex-shrink-0 items-center max-[820px]:w-auto">
          <Link
            href="/#certificates"
            className="inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2 font-jetbrains-mono text-xs tracking-wider uppercase transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03] hover:border-[#3e4b63] hover:bg-[#2a3447] hover:text-white active:scale-[0.96]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
        </div>

        {/* Center: Persistent Certificate Number Switcher Pill */}
        <div className="relative flex flex-col items-center">
          <div className="nav-pill hidden h-14 max-w-[760px] items-center rounded-full border border-white/40 px-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.35),inset_0_2px_4px_rgba(255,255,255,0.22)] backdrop-blur-xl sm:flex">
            <div className="nav-links-group relative flex flex-shrink-0 items-center gap-1 overflow-visible sm:gap-1.5">
              {CERTIFICATES_DATA.map((item) => {
                const isCurrent = item.id.toLowerCase() === activeId;
                return (
                  <Link
                    key={item.id}
                    href={`/certificates/${item.id}`}
                    title={item.title}
                    className={`relative whitespace-nowrap rounded-full px-3 py-1.5 font-jetbrains-mono text-[13px] transition-colors sm:px-3.5 sm:text-[14px] ${
                      isCurrent
                        ? "font-medium text-white"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="cert-nav-active-pill"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-full border border-white bg-white/[0.06]"
                      />
                    )}
                    <span className="relative z-10">{item.number}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Balanced Spacer */}
        <div
          className="w-[160px] flex-shrink-0 max-[820px]:hidden"
          aria-hidden="true"
        />
      </nav>

      {children}
    </div>
  );
}
