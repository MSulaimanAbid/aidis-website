
"use client";

import { useEffect, useRef } from "react";

const FRAME_COUNT = 96;

export default function ScrollSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    let images: HTMLImageElement[] = [];
    let currentFrame = -1;
    let animationId = 0;
    let isMounted = true;

    const isMobile = window.innerWidth < 768;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameNumbers = Array.from(
      { length: FRAME_COUNT },
      (_, i) => i + 1
    );

    if (isMobile) {
      frameNumbers = frameNumbers.filter(
        (number) => number % 2 === 1
      );
    }

    if (reducedMotion) {
      frameNumbers = [1];
    }

    // Resize canvas for sharp display.
    const resizeCanvas = () => {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      if (currentFrame >= 0) {
        drawFrame(currentFrame);
      }
    };

    // Draw transparent frame.
    const drawFrame = (index: number) => {
      const img = images[index];

      if (!img) return;

      const width = canvas.width;
      const height = canvas.height;

      context.clearRect(0, 0, width, height);

      // Keep the object slightly smaller than the screen.
      const scale =
        Math.min(width / img.width, height / img.height) *
        0.82;

      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;

      const x = (width - drawWidth) / 2;
      const y = (height - drawHeight) / 2;

      context.drawImage(
        img,
        x,
        y,
        drawWidth,
        drawHeight
      );
    };

    // Use the entire website's scroll position.
    const updateFrame = () => {
      animationId = 0;

      if (!isMounted || images.length === 0) return;

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(
              1,
              Math.max(0, window.scrollY / maxScroll)
            )
          : 0;

      const frameIndex = Math.round(
        progress * (images.length - 1)
      );

      if (frameIndex !== currentFrame) {
        currentFrame = frameIndex;
        drawFrame(currentFrame);
      }
    };

    // Smooth scroll updates.
    const scheduleDraw = () => {
      if (!animationId) {
        animationId = requestAnimationFrame(updateFrame);
      }
    };

    const handleResize = () => {
      resizeCanvas();
      scheduleDraw();
    };

    // Load all transparent frames.
    const loadImages = async () => {
      try {
        images = await Promise.all(
          frameNumbers.map((number) => {
            return new Promise<HTMLImageElement>(
              (resolve, reject) => {
                const img = new Image();

                const filename = String(number).padStart(
                  3,
                  "0"
                );

                img.src = `/frames-transparent/frame-${filename}.webp`;

                img.onload = () => resolve(img);

                img.onerror = () =>
                  reject(
                    new Error(
                      `Could not load frame ${filename}`
                    )
                  );
              }
            );
          })
        );

        if (!isMounted) return;

        currentFrame = -1;
        scheduleDraw();
      } catch (error) {
        console.error(
          "AIDIS animation loading failed:",
          error
        );
      }
    };

    resizeCanvas();

    window.addEventListener("scroll", scheduleDraw, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    loadImages();

    return () => {
      isMounted = false;

      window.removeEventListener("scroll", scheduleDraw);
      window.removeEventListener("resize", handleResize);

      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        style={{
          background: "transparent",
        }}
      />
    </div>
  );
}
