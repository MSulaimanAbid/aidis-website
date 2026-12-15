"use client";

import { motion } from "motion/react";

interface HeroSectionProps {
  introDone: boolean;
}

export default function HeroSection({ introDone }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-12 pt-24 text-center md:px-10"
    >
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-5 text-xs tracking-[0.4em] text-purple-300 sm:text-sm"
        >
          DATA • TECHNOLOGY • INNOVATION
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="text-4xl font-bold leading-tight tracking-tight drop-shadow-[0_0_20px_rgba(168,85,247,0.25)] sm:text-6xl md:text-7xl"
        >
          Transforming Data Into
          <span className="block text-purple-400">Intelligent Solutions.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-base text-gray-400 sm:text-lg"
        >
          We build smart digital solutions that help businesses understand data,
          solve problems, and grow with technology.
        </motion.p>

        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          whileHover={{ scale: 1.04 }}
          className="mt-9 rounded-full bg-purple-600 px-8 py-4 text-sm font-semibold text-white transition hover:bg-purple-500 sm:text-base"
        >
          Explore Our Services →
        </motion.a>
      </div>
    </section>
  );
}
