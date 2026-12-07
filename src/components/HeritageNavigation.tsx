"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const NAV_LINKS = [
  { label: "Explore Stories", href: "#philosophy" },
  { label: "Shop Artwork", href: "#crafts" },
  { label: "Meet the Makers", href: "#makers" },
  { label: "About Karigar", href: "#journey" },
];

export function HeritageNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <nav
      aria-label="Primary Karigar navigation"
      className="pointer-events-none absolute top-0 right-0 left-0 z-30 flex items-center justify-between px-5 py-4 sm:px-9 sm:py-6 md:px-12"
    >
      {/* Left: Minimal embroidery-inspired Karigar emblem */}
      <a
        href="#hero-story"
        aria-label="Karigar home"
        className="pointer-events-auto group flex items-center gap-2.5 focus:outline-none"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:rotate-45"
        >
          {/* Four-petal woven diamond emblem */}
          <path
            d="M16 2 C17.8 9 23 14.2 30 16 C23 17.8 17.8 23 16 30 C14.2 23 9 17.8 2 16 C9 14.2 14.2 9 16 2 Z"
            stroke="#8D382C"
            strokeWidth="1.6"
            fill="#A34D3A"
            fillOpacity="0.14"
          />
          <circle cx="16" cy="16" r="2.6" fill="#8D382C" />
          <path
            d="M16 6.5 V11 M16 21 V25.5 M6.5 16 H11 M21 16 H25.5"
            stroke="#392A22"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </a>

      {/* Right: Simple two-line hamburger menu */}
      <div ref={menuContainerRef} className="pointer-events-auto relative">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="heritage-menu-drawer"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer flex-col items-end justify-center gap-[7px] rounded-full transition-opacity hover:opacity-75 focus:outline-none"
        >
          <span
            className={`block h-[1.75px] w-7 bg-[#392A22] transition-transform duration-300 ${
              menuOpen ? "translate-y-[4.4px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.75px] w-7 bg-[#392A22] transition-transform duration-300 ${
              menuOpen ? "-translate-y-[4.4px] -rotate-45" : ""
            }`}
          />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="heritage-menu-drawer"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="paper-grain absolute right-0 mt-2 w-56 origin-top-right border border-[#392A22]/25 bg-[#FFF1D6] p-5 shadow-[3px_5px_0px_rgba(57,42,34,0.12)]"
            >
              <div className="border-b border-dashed border-[#A34D3A]/40 pb-2 text-[10px] font-semibold tracking-[0.22em] text-[#8D382C] uppercase">
                Karigar Journal
              </div>
              <ul className="mt-3 flex flex-col gap-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-display block text-lg tracking-[0.03em] text-[#392A22] uppercase transition-colors hover:text-[#A34D3A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
