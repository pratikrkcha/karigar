"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface HeroBrandOverlayProps {
  scrollYProgress: MotionValue<number>;
}

export function HeroBrandOverlay({ scrollYProgress }: HeroBrandOverlayProps) {
  const shouldReduceMotion = useReducedMotion();
  const [interactive, setInteractive] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const shouldBeInteractive = latest < 0.15;
    if (shouldBeInteractive !== interactive) {
      setInteractive(shouldBeInteractive);
    }
  });

  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.18], [1, 1, 0]);
  const veilOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const translateY = useTransform(
    scrollYProgress,
    [0, 0.18],
    shouldReduceMotion ? [0, 0] : [0, -80]
  );
  const filter = useTransform(
    scrollYProgress,
    [0, 0.18],
    shouldReduceMotion
      ? ["blur(0px)", "blur(0px)"]
      : ["blur(0px)", "blur(10px)"]
  );

  return (
    <>
      {/* Subtle localized ivory studio top veil dissolving cleanly with the overlay */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: veilOpacity }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[44%] sm:h-[42%]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(237, 226, 212, 0.86) 0%, rgba(235, 223, 207, 0.68) 52%, rgba(235, 223, 207, 0.24) 80%, rgba(235, 223, 207, 0) 100%)",
          }}
        />
      </motion.div>

      {/* Hero branding overlay exiting softly upward during the first ~18% of scroll */}
      <motion.header
        style={{
          opacity,
          y: translateY,
          filter,
          willChange: "transform, opacity, filter",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center px-5 pt-11 text-center sm:pt-8 md:pt-9"
      >
        {/* Subtle symmetrical embroidery-inspired ornamental motif */}
        <svg
          width="36"
          height="16"
          viewBox="0 0 44 18"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-80 sm:mb-2.5"
        >
          <path
            d="M4 9 H14 M30 9 H40"
            stroke="#963E2E"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeDasharray="2.5 2.5"
          />
          <path
            d="M22 2 C23.4 6.2 25.8 7.8 29 9 C25.8 10.2 23.4 11.8 22 16 C20.6 11.8 18.2 10.2 15 9 C18.2 7.8 20.6 6.2 22 2 Z"
            stroke="#963E2E"
            strokeWidth="1.25"
            fill="#963E2E"
            fillOpacity="0.16"
          />
          <circle cx="22" cy="9" r="1.4" fill="#49372B" />
        </svg>

        {/* 1. Dominant Brand Identity: KARIGAR */}
        <h1
          className="font-serif leading-[0.86] font-semibold tracking-[0.10em] text-[#963E2E] uppercase sm:tracking-[0.12em]"
          style={{
            fontSize: "clamp(3.55rem, min(9.5vw, 15.2vh), 8.6rem)",
          }}
        >
          Karigar
        </h1>

        {/* 2. Supporting Tagline */}
        <p
          className="font-serif mt-2 leading-[1.18] font-medium text-[#49372B] sm:mt-2.5 md:whitespace-nowrap"
          style={{
            fontSize: "clamp(1.3rem, min(2.3vw, 3.8vh), 2.15rem)",
          }}
        >
          Behind every craft, there is a story.
        </p>

        {/* 3. Quiet Editorial Description */}
        <p className="mt-2.5 max-w-md text-[14px] leading-[1.45] tracking-[0.02em] text-[#5B4739] sm:mt-3 sm:text-[15.5px]">
          Celebrating the hands behind India&apos;s handmade heritage.
        </p>

        {/* 4. Refined Call-to-Action Buttons */}
        <div
          className={`mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4 ${
            interactive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <a
            href="#philosophy"
            tabIndex={interactive ? 0 : -1}
            className="inline-flex h-[43px] items-center justify-center rounded-full bg-[#963E2E] px-4 text-[12.5px] font-medium tracking-[0.02em] text-[#FAF4EA] transition-colors duration-200 hover:bg-[#7E3224] sm:px-6 sm:text-[13.5px]"
          >
            Explore the Stories
          </a>
          <a
            href="#crafts"
            tabIndex={interactive ? 0 : -1}
            className="inline-flex h-[43px] items-center justify-center rounded-full border border-[#465032] bg-[#FAF4EA]/70 px-4 text-[12.5px] font-medium tracking-[0.02em] text-[#465032] transition-colors duration-200 hover:bg-[#465032] hover:text-[#FAF4EA] sm:px-6 sm:text-[13.5px]"
          >
            Discover the Crafts
          </a>
        </div>
      </motion.header>
    </>
  );
}
