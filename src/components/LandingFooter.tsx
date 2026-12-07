"use client";

import { motion, useReducedMotion } from "framer-motion";

export function LandingFooter() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="paper-grain relative bg-[#8D382C] px-5 pt-14 pb-12 text-[#FFF1D6] sm:px-8 sm:pt-20 sm:pb-16">
      {/* Subtle low-contrast hand-stitched embroidery border pattern */}
      <div
        aria-hidden="true"
        className="mx-auto mb-12 flex max-w-5xl items-center justify-center gap-3 opacity-35"
      >
        <span className="h-px flex-1 border-t border-dashed border-[#F9DFA9]" />
        <svg width="88" height="16" viewBox="0 0 88 16" fill="none">
          <path
            d="M4,8 L14,3 L24,8 L14,13 Z M34,8 L44,3 L54,8 L44,13 Z M64,8 L74,3 L84,8 L74,13 Z"
            stroke="#F9DFA9"
            strokeWidth="1.2"
          />
        </svg>
        <span className="h-px flex-1 border-t border-dashed border-[#F9DFA9]" />
      </div>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="font-display text-[2.8rem] leading-[0.92] font-semibold tracking-[-0.01em] text-[#FFF1D6] uppercase sm:text-[4rem] md:text-[4.8rem]">
          Made by hands.
          <br />
          Carried by stories.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.65] text-[#F9DFA9]/95 sm:text-[16px]">
          Discover the people, traditions, and creativity behind India&apos;s
          handmade heritage.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#philosophy"
            className="inline-flex w-full max-w-xs items-center justify-center rounded-full bg-[#F9DFA9] px-7 py-3 text-[13px] font-semibold tracking-[0.03em] text-[#392A22] transition-colors duration-200 hover:bg-[#FFF1D6] sm:w-auto"
          >
            Begin Exploring
          </a>
          <a
            href="#makers"
            className="inline-flex w-full max-w-xs items-center justify-center rounded-full border border-[#F9DFA9]/70 px-7 py-3 text-[13px] font-medium tracking-[0.03em] text-[#FFF1D6] transition-colors duration-200 hover:bg-[#A34D3A] sm:w-auto"
          >
            Share an Artisan&apos;s Story
          </a>
        </div>
      </motion.div>

      {/* Minimal cultural journal colophon */}
      <div className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-3 border-t border-dashed border-[#F9DFA9]/30 pt-7 text-center sm:mt-20 sm:flex-row sm:text-left">
        <a
          href="#hero-story"
          className="font-serif text-xl font-semibold tracking-[0.22em] text-[#FFF1D6] uppercase transition-opacity hover:opacity-80"
        >
          Karigar
        </a>
        <p className="text-[12px] tracking-[0.04em] text-[#F9DFA9]/80">
          An editorial homage to India&apos;s living craft traditions.
        </p>
      </div>
    </footer>
  );
}
