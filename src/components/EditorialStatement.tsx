"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArtisanPhotoCollage } from "@/components/ArtisanPhotoCollage";

export function EditorialStatement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="statement"
      className="paper-grain relative bg-[#F9DFA9] px-5 pt-10 pb-24 sm:px-8 sm:pt-14 sm:pb-28 md:pb-32"
    >
      {/* Subtle block-print dotted border ornament */}
      <div
        aria-hidden="true"
        className="mx-auto mb-14 flex max-w-4xl items-center justify-center gap-3 opacity-45"
      >
        <span className="h-px flex-1 border-t border-dashed border-[#A34D3A]/60" />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
            fill="#A34D3A"
            fillOpacity="0.55"
          />
        </svg>
        <span className="h-px flex-1 border-t border-dashed border-[#A34D3A]/60" />
      </div>

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl text-center"
      >
        <h2 className="font-display text-[3.8rem] leading-[0.86] font-bold tracking-[-0.025em] text-[#A34D3A] uppercase sm:text-[6.2rem] md:text-[8rem] lg:text-[9.25rem]">
          NOT JUST
          <br />
          AN OBJECT.
        </h2>

        <div className="mt-4 flex justify-center sm:mt-6">
          <span className="printed-stamp inline-block -rotate-2 border border-dashed border-[#A34D3A]/70 bg-[#FFF1D6] px-5 py-2 font-display text-[1.1rem] font-medium tracking-[0.06em] text-[#8D382C] uppercase sm:px-7 sm:py-2.5 sm:text-[1.45rem]">
            A story made by hand.
          </span>
        </div>
      </motion.div>

      <ArtisanPhotoCollage />
    </section>
  );
}
