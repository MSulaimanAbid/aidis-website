"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

/**
 * Adjustable Intro Animation Settings
 * - INTRO_HOLD_MS: How long the logo stays centered before moving to the header.
 * - INTRO_MOVE_DURATION_S: Duration of the fly-to-header transform (seconds).
 * - INTRO_LOGO_SIZE_PX: Starting width/height of the centered intro logo (px).
 */
export const INTRO_HOLD_MS = 750;
export const INTRO_MOVE_DURATION_S = 1.25;
export const INTRO_LOGO_SIZE_PX = 104;

interface IntroPreloaderProps {
  targetId?: string;
  onComplete: () => void;
}

interface TargetTransform {
  x: number;
  y: number;
  scale: number;
}

export default function IntroPreloader({
  targetId = "header-logo-target",
  onComplete,
}: IntroPreloaderProps) {
  const [phase, setPhase] = useState<"hold" | "move" | "done">("hold");
  const [progress, setProgress] = useState(0);
  const [targetTransform, setTargetTransform] =
    useState<TargetTransform | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setPhase("done");
      onComplete();
      return;
    }

    // Subtle counter animation during the initial hold
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / INTRO_HOLD_MS) * 100));
      setProgress(pct);
      if (elapsed < INTRO_HOLD_MS) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const holdTimer = window.setTimeout(() => {
      const targetEl = document.getElementById(targetId);
      const containerEl = containerRef.current;
      if (targetEl && containerEl) {
        const rect = targetEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();
        const startCenterX = containerRect.left + containerRect.width / 2;
        const startCenterY = containerRect.top + containerRect.height / 2;
        const targetCenterX = rect.left + rect.width / 2;
        const targetCenterY = rect.top + rect.height / 2;

        setTargetTransform({
          x: targetCenterX - startCenterX,
          y: targetCenterY - startCenterY,
          scale: rect.width / INTRO_LOGO_SIZE_PX,
        });
      }
      setPhase("move");
    }, INTRO_HOLD_MS);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
    };
  }, [targetId, onComplete]);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* Dark purple-black backdrop that fades out as the logo flies to header */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "move" ? 0 : 1 }}
        transition={{
          duration: INTRO_MOVE_DURATION_S * 0.85,
          ease: "easeOut",
        }}
        className="absolute inset-0 bg-[#16051F]"
      />

      {/* Subtle bottom-left counter inspired by video_1.mp4 */}
      <motion.div
        initial={{ opacity: 0.85 }}
        animate={{ opacity: phase === "move" ? 0 : 0.85 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute bottom-8 left-8 font-mono text-xs tracking-[0.3em] text-purple-300/80"
      >
        {String(progress).padStart(2, "0")}%
      </motion.div>

      {/* Hardware-accelerated logo flying from center to top-left header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 0, y: 0 }}
        animate={
          phase === "move" && targetTransform
            ? {
                opacity: 1,
                x: targetTransform.x,
                y: targetTransform.y,
                scale: targetTransform.scale,
              }
            : { opacity: 1, scale: 1, x: 0, y: 0 }
        }
        transition={
          phase === "move"
            ? {
                duration: INTRO_MOVE_DURATION_S,
                ease: [0.22, 1, 0.36, 1],
              }
            : {
                duration: 0.35,
                ease: "easeOut",
              }
        }
        onAnimationComplete={() => {
          if (phase === "move") {
            setPhase("done");
            onComplete();
          }
        }}
        style={{
          width: INTRO_LOGO_SIZE_PX,
          height: INTRO_LOGO_SIZE_PX,
          willChange: "transform, opacity",
        }}
        className="relative z-10 flex items-center justify-center"
      >
        <Image
          src="/aidis-logo.png"
          alt=""
          width={INTRO_LOGO_SIZE_PX}
          height={INTRO_LOGO_SIZE_PX}
          priority
          className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(168,85,247,0.45)]"
        />
      </motion.div>
    </div>
  );
}
