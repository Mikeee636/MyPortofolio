"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useMichaelReducedMotion } from "../context/MichaelContext";

export function CometCard({
  rotateDepth = 5,
  translateDepth = 4,
  className,
  children,
}: {
  rotateDepth?: number;
  translateDepth?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useMichaelReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx);
  const sy = useSpring(my);

  const rotateX = useTransform(
    sy,
    [-0.5, 0.5],
    [`-${rotateDepth}deg`, `${rotateDepth}deg`]
  );
  const rotateY = useTransform(
    sx,
    [-0.5, 0.5],
    [`${rotateDepth}deg`, `-${rotateDepth}deg`]
  );
  const translateX = useTransform(
    sx,
    [-0.5, 0.5],
    [`-${translateDepth}px`, `${translateDepth}px`]
  );
  const translateY = useTransform(
    sy,
    [-0.5, 0.5],
    [`${translateDepth}px`, `-${translateDepth}px`]
  );
  const gx = useTransform(sx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(sy, [-0.5, 0.5], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.9) 10%, rgba(255, 255, 255, 0.75) 20%, rgba(255, 255, 255, 0) 80%)`;

  return (
    <div
      className={["perspective-distant transform-3d", className]
        .filter(Boolean)
        .join(" ")}
    >
      <motion.div
        ref={ref}
        onMouseMove={(e) => {
          if (!ref.current || reduced) return;
          const rect = ref.current.getBoundingClientRect();
          mx.set((e.clientX - rect.left) / rect.width - 0.5);
          my.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{
          rotateX,
          rotateY,
          translateX,
          translateY,
          boxShadow: "0 16px 40px -24px rgba(3, 24, 53, 0.25)",
        }}
        initial={{ scale: 1, z: 0 }}
        whileHover={
          reduced
            ? undefined
            : {
                scale: 1.015,
                z: 10,
                transition: { duration: 0.2 },
              }
        }
        className="relative rounded-2xl"
      >
        {children}
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 h-full w-full rounded-[16px] mix-blend-overlay"
          style={{
            background: glareBg,
            opacity: 0.16,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </div>
  );
}
