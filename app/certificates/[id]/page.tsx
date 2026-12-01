"use client";

import React, { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { CERTIFICATES_DATA } from "../../data/certificates";
import { useMichaelReducedMotion } from "../../context/MichaelContext";

export default function CertificateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const currentIndex = CERTIFICATES_DATA.findIndex(
    (c) => c.id.toLowerCase() === id.toLowerCase()
  );

  const reduced = useMichaelReducedMotion();

  if (currentIndex === -1) {
    notFound();
  }

  const cert = CERTIFICATES_DATA[currentIndex];
  const prevCert =
    CERTIFICATES_DATA[
      (currentIndex - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length
    ];
  const nextCert =
    CERTIFICATES_DATA[(currentIndex + 1) % CERTIFICATES_DATA.length];

  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 pb-12 pt-24 sm:px-6 sm:pb-14 md:pt-36">
      <motion.div
        initial={!reduced ? { opacity: 0, y: 20, scale: 0.97 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
      >
        {/* Left: Full Uncropped Certificate Image */}
        <div
          className={`dialog-preview ${cert.color} !h-auto flex items-center justify-center rounded-3xl p-4 shadow-2xl sm:p-6 lg:col-span-7`}
        >
          <img
            src={cert.image}
            alt={cert.title}
            className="max-h-[75dvh] w-full rounded-2xl object-contain shadow-xl"
          />
        </div>

        {/* Right: Certificate Title & Description */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <h1 className="font-serif-display text-3xl leading-tight sm:text-5xl">
            {cert.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed opacity-85 sm:text-base">
            {cert.description}
          </p>

          {/* Circular Prev / Next Arrow Buttons */}
          <div className="mt-8 flex items-center gap-3 border-t border-current/15 pt-6">
            <Link
              href={`/certificates/${prevCert.id}`}
              aria-label={`Previous certificate (${prevCert.number})`}
              title={prevCert.title}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:bg-current/10 active:scale-90"
            >
              <ChevronLeft className="h-4 w-4" />
            </Link>
            <Link
              href={`/certificates/${nextCert.id}`}
              aria-label={`Next certificate (${nextCert.number})`}
              title={nextCert.title}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:bg-current/10 active:scale-90"
            >
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
