"use client";
import { useCallback, useState } from "react";
import DataSphere from "@/components/DataSphere";
import IntroPreloader from "@/components/IntroPreloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import { motion } from "motion/react";
import {
  ChartNoAxesCombined,
  BrainCircuit,
  Code2,
} from "lucide-react";


export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#16051F] text-white">
      {/* Intro-to-Header Logo Animation (runs once on initial load) */}
      <IntroPreloader onComplete={handleIntroComplete} />

      {/* Global Living Data Stream */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
        <DataSphere />
      </div>

      {/* Animated Purple Glow */}
      <div className="pointer-events-none absolute left-1/2 top-40 -z-10 h-96 w-96 -translate-x-1/2 animate-pulse rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute right-0 top-96 -z-10 h-72 w-72 animate-pulse rounded-full bg-violet-500/10 blur-[100px]" />

      {/* Top Header */}
      <Navbar introDone={introDone} />

      {/* Single-Page Hero Section */}
      <HeroSection introDone={introDone} />

      
{/* Services Section */}
<section
  id="services"
  className="relative isolate flex min-h-screen flex-col justify-center px-6 pb-12 pt-24 md:px-10"
>
  <div className="mx-auto w-full max-w-7xl">

    <div className="mb-10 text-center">
      <p className="mb-4 text-sm tracking-[0.4em] text-purple-300">
        OUR EXPERTISE
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        What We <span className="text-purple-400">Do</span>
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-gray-400">
        We combine data, intelligence, and technology to
        create solutions for tomorrow.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-3">

      {[
        {
          title: "Data Science & Analytics",
          description:
            "Turn complex data into useful insights through analytics, visualization, and predictive modeling.",
          icon: ChartNoAxesCombined,
        },
        {
          title: "Artificial Intelligence",
          description:
            "Build intelligent solutions using machine learning, deep learning, and modern AI technologies.",
          icon: BrainCircuit,
        },
        {
          title: "Software Development",
          description:
            "Create modern, reliable, and scalable software experiences for businesses and people.",
          icon: Code2,
        },
      ].map((service) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={service.title}
            whileHover={{ y: -12, scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl border border-purple-900/70 bg-[#220B30]/80 p-9 transition-colors hover:border-purple-400"
          >

            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-600/20 text-purple-300 transition-colors group-hover:bg-purple-600 group-hover:text-white">
              <Icon size={28} strokeWidth={1.8} />
            </div>

            <h3 className="text-xl font-semibold text-white">
              {service.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              {service.description}
            </p>

            <div className="mt-8 text-sm font-semibold text-purple-300">
              Explore Service →
            </div>

          </motion.div>
        );
      })}

    </div>
  </div>
</section>


{/* Portfolio Section */}
<section
  id="portfolio"
  className="relative isolate flex min-h-screen flex-col justify-center px-6 pb-12 pt-24 md:px-10"
>
  <div className="mx-auto w-full max-w-7xl">

    <div className="mb-16 text-center">
      <p className="mb-4 text-sm tracking-[0.4em] text-purple-300">
        OUR WORK
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        Featured <span className="text-purple-400">Projects</span>
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-gray-400">
        Exploring ideas and building intelligent digital solutions.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-3">

      {[
        {
          number: "01",
          category: "DATA ANALYTICS",
          title: "Business Intelligence",
          description:
            "Transforming business data into clear insights through interactive dashboards and visualization.",
          tags: ["Python", "Power BI", "Analytics"],
        },
        {
          number: "02",
          category: "MACHINE LEARNING",
          title: "Predictive Intelligence",
          description:
            "Using machine learning models to discover patterns and support smarter decisions.",
          tags: ["Python", "ML", "AI"],
        },
        {
          number: "03",
          category: "WEB DEVELOPMENT",
          title: "Digital Experiences",
          description:
            "Designing modern, responsive, and user-friendly digital experiences.",
          tags: ["React", "Next.js", "UI/UX"],
        },
      ].map((project) => (
        <motion.div
          key={project.number}
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
          className="group overflow-hidden rounded-2xl border border-purple-900/70 bg-[#220B30] transition hover:border-purple-400"
        >

          <div className="flex h-48 items-center justify-center bg-gradient-to-br from-purple-900/70 via-[#220B30] to-[#16051F]">
            <span className="text-7xl font-bold text-purple-400/30 transition group-hover:text-purple-400/70">
              {project.number}
            </span>
          </div>

          <div className="p-8">

            <p className="text-xs tracking-[0.3em] text-purple-300">
              {project.category}
            </p>

            <h3 className="mt-4 text-2xl font-bold">
              {project.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-purple-800 px-3 py-1 text-xs text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>
        </motion.div>
      ))}

    </div>
  </div>
</section>



{/* About AIDIS Section */}
<section
  id="about"
  className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-12 pt-24 md:px-10"
>
  <div className="mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

    {/* Left Content */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="mb-4 text-sm tracking-[0.4em] text-purple-300">
        WHO WE ARE
      </p>

      <h2 className="text-4xl font-bold leading-tight md:text-5xl">
        Technology With
        <span className="block text-purple-400">
          A Purpose.
        </span>
      </h2>

      <p className="mt-7 leading-8 text-gray-400">
        AIDIS is a technology-focused company driven by data,
        artificial intelligence, and software innovation.
        We aim to turn complex challenges into practical
        digital solutions.
      </p>

      <p className="mt-5 leading-8 text-gray-400">
        Our focus is on building useful, intelligent, and
        reliable technology that helps businesses move forward.
      </p>

      <a
        href="#contact"
        className="mt-9 inline-block rounded-full border border-purple-500 px-7 py-3 font-semibold text-purple-300 transition hover:bg-purple-600 hover:text-white"
      >
        Get to Know Us →
      </a>
    </motion.div>

    {/* Right Visual Panel */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="absolute inset-0 rounded-3xl bg-purple-600/20 blur-3xl" />

      <div className="relative space-y-5 rounded-3xl border border-purple-800/60 bg-[#220B30] p-8 md:p-12">

        <div className="mb-10 flex items-center justify-between">
          <span className="text-sm tracking-[0.3em] text-purple-300">
            THE AIDIS APPROACH
          </span>
          <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_15px_#36E6B0]" />
        </div>

        {[
          { number: "01", title: "DATA", detail: "Understand the information" },
          { number: "02", title: "INTELLIGENCE", detail: "Discover meaningful insights" },
          { number: "03", title: "INNOVATION", detail: "Build practical solutions" },
        ].map((item, index) => (
          <motion.div
            key={item.number}
            whileHover={{ x: 8 }}
            className="flex items-center gap-5 rounded-xl border border-purple-900/70 bg-[#16051F] p-5"
          >
            <span className="text-sm text-purple-400">
              {item.number}
            </span>

            <div>
              <h3 className="font-bold tracking-widest text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                {item.detail}
              </p>
            </div>
          </motion.div>
        ))}

        <div className="pt-5 text-center text-sm tracking-[0.4em] text-purple-300">
          THINK • BUILD • TRANSFORM
        </div>

      </div>
    </motion.div>

  </div>
</section>


{/* Contact Section */}
<section
  id="contact"
  className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-12 pt-24 md:px-10"
>
  <div className="absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="mx-auto max-w-4xl rounded-3xl border border-purple-800/60 bg-[#220B30]/80 p-8 text-center md:p-16"
  >
    <p className="mb-5 text-sm tracking-[0.4em] text-purple-300">
      LET'S CONNECT
    </p>

    <h2 className="text-4xl font-bold md:text-6xl">
      Have an Idea?
      <span className="mt-2 block text-purple-400">
        Let's Build It.
      </span>
    </h2>

    <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
      Have a project, a business challenge, or an idea?
      Let's explore how data and technology can help bring it to life.
    </p>

    <a
      href="mailto:YOUR_EMAIL_HERE"
      className="mt-10 inline-block rounded-full bg-purple-600 px-9 py-4 font-semibold text-white transition hover:scale-105 hover:bg-purple-500"
    >
      Contact AIDIS →
    </a>

    <p className="mt-6 text-sm text-gray-500">
      We look forward to hearing from you.
    </p>
  </motion.div>
</section>
      
  {/* Footer */}
<footer className="border-t border-purple-900/60 px-8 py-10">

  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">

    <h2 className="text-3xl font-bold tracking-widest">
      AIDIS<span className="text-purple-400">.</span>
    </h2>

    <p className="text-sm text-gray-500">
      Data. Technology. Innovation.
    </p>

    <p className="text-sm text-gray-500">
      © 2026 AIDIS. All rights reserved.
    </p>

  </div>
</footer>

</main>
);
}
