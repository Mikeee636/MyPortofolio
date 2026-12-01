"use client";

import React from "react";
import { motion } from "framer-motion";
import { useMichaelReducedMotion } from "./context/MichaelContext";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useMichaelReducedMotion();

  return (
    <motion.div
      initial={!reduced ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
