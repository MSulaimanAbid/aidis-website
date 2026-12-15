"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  introDone: boolean;
}

export default function HeroSection({ introDone }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[92vh] flex-col items-center justify-center px-6 pb-20 pt-28 text-center md:px-10"
    >
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-5 font-mono text-xs tracking-[0.28em] text-[#C9A7FF]/85"
        >
          DATA · TECHNOLOGY · INNOVATION
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Transforming Data Into{" "}
          <span className="text-[#C9A7FF]">Intelligent Solutions.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
        >
          We build smart digital solutions that help businesses understand data,
          solve complex problems, and grow with modern technology.
        </motion.p>

        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
          className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#9B4DFF] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#8A38F5]"
        >
          <span>Explore Our Services</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </motion.a>
      </div>
    </section>
  );
}
