"use client";

import { useEffect } from "react";

export default function MichaelDesignCursor() {
  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const cursor = document.createElement("div");
    cursor.className = "design-cursor";
    cursor.setAttribute("aria-hidden", "true");

    const ring = document.createElement("span");
    ring.className = "design-cursor-ring";

    const dot = document.createElement("span");
    dot.className = "design-cursor-dot";

    cursor.append(ring, dot);
    document.body.append(cursor);

    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    function hide() {
      cancelAnimationFrame(rafId);
      rafId = 0;
      cursor.dataset.visible = "false";
      delete cursor.dataset.pressed;
      document.documentElement.classList.remove("design-cursor-active");
    }

    function onPointerMove(e: PointerEvent) {
      if (!mq.matches || e.pointerType !== "mouse") {
        hide();
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      if (
        !target ||
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        hide();
        return;
      }
      const container = target.closest("dialog[open]") || document.body;
      if (cursor.parentElement !== container) {
        container.append(cursor);
      }
      cursor.dataset.interactive = String(
        Boolean(
          target.closest(
            "a, button, [role='button'], #play-slider, #volume-slider, .recorder"
          )
        )
      );
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          cursor.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
          cursor.dataset.visible = "true";
          document.documentElement.classList.add("design-cursor-active");
        });
      }
    }

    function onPointerDown() {
      cursor.dataset.pressed = "true";
    }

    function onPointerUp() {
      delete cursor.dataset.pressed;
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Tab") hide();
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", hide);
    mq.addEventListener("change", hide);

    return () => {
      cancelAnimationFrame(rafId);
      hide();
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", hide);
      mq.removeEventListener("change", hide);
      cursor.remove();
    };
  }, []);

  return null;
}
