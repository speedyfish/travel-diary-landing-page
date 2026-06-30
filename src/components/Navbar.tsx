"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/constants/navigation";
import Image from "next/image";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);

        if (visibleEntries.length === 0) return;

        const mostVisible = visibleEntries.reduce((a, b) =>
          a.intersectionRatio > b.intersectionRatio ? a : b
        );

        setActiveSection(mostVisible.target.id);
      },
      {
        threshold: [0.25, 0.5, 0.75],
      }
    );

    for (const { href } of NAV_LINKS) {
      const section = document.getElementById(href);

      if (section) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, []);

  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Glassmorphism container */}
      <nav className="backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-row items-center gap-8">
            <Image
              src="/images/logo.png"
              width={40}
              height={40}
              alt="Travel Diary: Budget Tracker logo"
            />
            <Link href="/" className="font-semibold text-lg tracking-tight">
              Travel Diary: Budget Tracker
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;

              return (
                <Link
                  key={link.href}
                  href={`#${link.href}`}
                  className={`
                    transition-all duration-200 relative nav-link
                    ${
                      isActive
                        ? "text-black dark:text-white font-medium"
                        : "text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
                    }
                  `}
                >
                  {link.label}

                  {/* Active underline */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-black dark:bg-white rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-[4px]"
          >
            <span className="w-6 h-[2px] bg-black dark:bg-white" />
            <span className="w-6 h-[2px] bg-black dark:bg-white" />
            <span className="w-6 h-[2px] bg-black dark:bg-white" />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`
            md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="px-6 pb-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;

              return (
                <Link
                  key={link.href}
                  href={`#${link.href}`}
                  onClick={() => setOpen(false)}
                  className={`
                    text-sm py-2 transition-all
                    ${
                      isActive
                        ? "text-black dark:text-white font-medium"
                        : "text-black/60 dark:text-white/60"
                    }
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
