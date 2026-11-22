import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111c36] px-6 text-center text-[#fff9f1]">
      <p className="font-jetbrains-mono text-xs tracking-widest text-[#ffda3f] uppercase">
        404 // PAGE NOT FOUND
      </p>
      <h1 className="mt-3 font-serif-display text-6xl sm:text-8xl">
        Lost in the clouds.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b4bdcf] sm:text-base">
        Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#fff9f1]/30 bg-[#fff9f1]/10 px-5 py-2.5 text-xs font-medium text-[#fff9f1] backdrop-blur-sm transition hover:bg-[#fff9f1] hover:text-[#17201c]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Portfolio</span>
      </Link>
    </div>
  );
}
