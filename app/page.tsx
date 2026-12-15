"use client";

import { useCallback, useState } from "react";
import DataSphere from "@/components/DataSphere";
import IntroPreloader from "@/components/IntroPreloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
} from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Data Science & Analytics",
    description:
      "Turn complex data into clear, actionable insights through analytics, visualization, and predictive modeling.",
    icon: ChartNoAxesCombined,
  },
  {
    number: "02",
    title: "Artificial Intelligence",
    description:
      "Build intelligent systems using machine learning, deep learning, and modern AI architectures.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Software Development",
    description:
      "Engineer modern, reliable, and scalable software experiences tailored for businesses and people.",
    icon: Code2,
  },
];

const CONCEPTS = [
  {
    number: "01",
    category: "DATA ANALYTICS",
    title: "Business Intelligence",
    description:
      "Transforming business data into clear insights through interactive dashboards and structured visualization.",
    tags: ["Python", "Power BI", "Analytics"],
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    title: "Predictive Intelligence",
    description:
      "Using machine learning models to discover underlying patterns and support smarter, faster decisions.",
    tags: ["Python", "ML", "AI"],
  },
  {
    number: "03",
    category: "WEB DEVELOPMENT",
    title: "Digital Experiences",
    description:
      "Designing modern, responsive, and user-focused web applications with clean engineering.",
    tags: ["React", "Next.js", "UI/UX"],
  },
];

const APPROACH_STEPS = [
  { number: "01", title: "Data", detail: "Understand the information" },
  { number: "02", title: "Intelligence", detail: "Discover meaningful insights" },
  { number: "03", title: "Innovation", detail: "Build practical solutions" },
];

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <main className="relative isolate min-h-screen bg-[#16051F] text-white">
      {/* Intro-to-Header Logo Animation */}
      <IntroPreloader onComplete={handleIntroComplete} />

      {/* Global Living Data Stream */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-65">
        <DataSphere />
      </div>

      {/* Top Navigation */}
      <Navbar introDone={introDone} />

      {/* Hero Section */}
      <HeroSection introDone={introDone} />

      {/* Services Section */}
      <section
        id="services"
        className="relative z-10 border-t border-white/[0.06] py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#C9A7FF]/80">
                OUR EXPERTISE
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                What We <span className="text-[#C9A7FF]">Do</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              We combine data, intelligence, and software engineering to build
              dependable solutions for tomorrow.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group border-t border-white/15 pt-8 transition-colors hover:border-[#9B4DFF]/70"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-[#C9A7FF]/70">
                      {service.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-[#C9A7FF] transition-colors group-hover:border-[#9B4DFF]/50 group-hover:bg-[#9B4DFF]/10">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio / Selected Concepts Section */}
      <section
        id="portfolio"
        className="relative z-10 border-t border-white/[0.06] py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#C9A7FF]/80">
                SELECTED CONCEPTS
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Our <span className="text-[#C9A7FF]">Capabilities</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              Representative solution concepts demonstrating how we apply
              analytics, machine learning, and modern web engineering.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CONCEPTS.map((concept) => (
              <article
                key={concept.number}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors hover:border-[#9B4DFF]/50 hover:bg-white/[0.03]"
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#C9A7FF]/80">
                      {concept.category}
                    </span>
                    <span className="font-mono text-xs text-white/35">
                      {concept.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {concept.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {concept.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {concept.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative z-10 border-t border-white/[0.06] py-24 md:py-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#C9A7FF]/80">
              ABOUT AIDIS
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Technology Built With{" "}
              <span className="text-[#C9A7FF]">Clarity and Purpose.</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-white/65">
              AIDIS is a technology-focused software house working across data
              science, artificial intelligence, analytics, and software
              development.
            </p>

            <p className="mt-4 text-base leading-relaxed text-white/65">
              Our focus is on building useful, intelligent, and reliable
              systems that help businesses understand their data and move
              forward with confidence.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-[#9B4DFF] hover:bg-[#9B4DFF]/15"
            >
              <span>Get to Know Us</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Right Panel: The AIDIS Approach */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-9">
              <div className="mb-7 flex items-center justify-between border-b border-white/[0.06] pb-5">
                <span className="font-mono text-xs tracking-[0.25em] text-[#C9A7FF]/85">
                  THE AIDIS APPROACH
                </span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#36E6B0]"
                />
              </div>

              <div className="divide-y divide-white/[0.06]">
                {APPROACH_STEPS.map((item) => (
                  <div
                    key={item.number}
                    className="flex items-baseline gap-5 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-xs text-[#C9A7FF]/70">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="text-base font-medium tracking-wide text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-white/[0.06] pt-5 font-mono text-xs tracking-[0.25em] text-white/45">
                THINK · BUILD · TRANSFORM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-10 border-t border-white/[0.06] py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/[0.08] bg-white/[0.02] px-7 py-14 text-center sm:px-12 sm:py-16">
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#C9A7FF]/80">
              LET&apos;S CONNECT
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have an Idea? Let&apos;s Build It.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              Whether you are exploring data analytics, AI systems, or custom
              software, we would be glad to hear from you.
            </p>

            <a
              href="#home"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#9B4DFF] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#8A38F5]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:px-10 md:text-left">
          <span className="text-lg font-semibold tracking-[0.18em] text-white">
            AIDIS<span className="text-[#9B4DFF]">.</span>
          </span>

          <p className="font-mono text-xs tracking-[0.2em] text-white/45">
            DATA · TECHNOLOGY · INNOVATION
          </p>

          <p className="text-xs text-white/45">
            © 2026 AIDIS. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
