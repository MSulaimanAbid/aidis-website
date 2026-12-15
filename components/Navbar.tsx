"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Adjustable Header Logo Settings
 * - HEADER_LOGO_SIZE_CLASS: Controls compact top-left logo dimensions (e.g. h-8 w-8 or h-9 w-9).
 */
const HEADER_LOGO_SIZE_CLASS = "h-8 w-8";

interface NavbarProps {
  introDone: boolean;
}

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "#services" },
  { id: "portfolio", label: "Portfolio", href: "#portfolio" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar({ introDone }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-purple-500/10 bg-[#16051F]/80 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10"
      >
        {/* Top-left compact brand mark + AIDIS. */}
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <div
            id="header-logo-target"
            className={`relative flex shrink-0 items-center justify-center ${HEADER_LOGO_SIZE_CLASS}`}
          >
            <Image
              src="/aidis-logo.png"
              alt="AIDIS Logo"
              width={36}
              height={36}
              priority
              className={`h-full w-full object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.45)] ${
                introDone ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <span className="text-xl font-bold tracking-widest text-white md:text-2xl">
            AIDIS<span className="text-purple-400">.</span>
          </span>
        </a>

        {/* Center navigation links with active section indicator */}
        <div className="hidden items-center gap-1.5 rounded-full border border-purple-500/20 bg-white/[0.03] p-1.5 backdrop-blur-md md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-purple-600/35 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Top-right CTA */}
        <a
          href="#contact"
          className="rounded-full bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
        >
          Let&apos;s Talk
        </a>
      </nav>
    </header>
  );
}
