"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/download", label: "Download" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Glassmorphism container */}
      <nav className="backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-semibold text-lg tracking-tight">
            TravelDiary
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    text-sm transition-all duration-200 relative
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
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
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
