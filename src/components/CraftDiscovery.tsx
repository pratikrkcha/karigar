"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface CraftCategory {
  title: string;
  subtitle: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
  spanClass: string;
  variant: "textile-label" | "signboard" | "jharokha" | "brass-folio" | "miniature";
}

const CRAFT_CATEGORIES: CraftCategory[] = [
  {
    title: "Textiles & Embroidery",
    subtitle: "Spun threads, handlooms, and centuries of stitchwork",
    note: "Warp, weft & needle",
    imageSrc: "/images/craft-textiles.jpg",
    imageAlt: "Handloom weaver working traditional natural-dyed threads on a wooden loom",
    spanClass: "md:col-span-7",
    variant: "textile-label",
  },
  {
    title: "Pottery & Ceramics",
    subtitle: "River clay, earthen kilns, and wheel-thrown stillness",
    note: "Earth, water & fire",
    imageSrc: "/images/craft-pottery.jpg",
    imageAlt: "Traditional Indian terracotta pots and vessels dried in sunlit warmth",
    spanClass: "md:col-span-5",
    variant: "signboard",
  },
  {
    title: "Woodcraft",
    subtitle: "Hand-carved teak blocks and chisels shaped by patience",
    note: "Carved by grain",
    imageSrc: "/images/craft-woodcraft.jpg",
    imageAlt: "Intricately hand-carved Indian floral wooden block for textile printing",
    spanClass: "md:col-span-4",
    variant: "jharokha",
  },
  {
    title: "Metalwork",
    subtitle: "Lost-wax molds, hammered brass, and glowing hearth forms",
    note: "Molten & hammered",
    imageSrc: "/images/craft-metalwork.jpg",
    imageAlt: "Handcrafted metal sculptures and earthen molds inside an artisan workshop",
    spanClass: "md:col-span-4",
    variant: "brass-folio",
  },
  {
    title: "Painting & Folk Art",
    subtitle: "Mineral pigments and living motifs brushed onto cotton paper",
    note: "Pigment & line",
    imageSrc: "/images/craft-painting.jpg",
    imageAlt: "Traditional Indian Madhubani folk painting with rich natural pigments",
    spanClass: "md:col-span-4",
    variant: "miniature",
  },
];

function CraftCard({
  item,
  index,
}: {
  item: CraftCategory;
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = {
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.05 },
    transition: {
      duration: 0.45,
      delay: shouldReduceMotion ? 0 : index * 0.06,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  if (item.variant === "textile-label") {
    return (
      <motion.article
        {...motionProps}
        className={`${item.spanClass} group relative border-2 border-dashed border-[#8D382C]/55 bg-[#FFF1D6] p-3.5 shadow-[3px_4px_0px_rgba(57,42,34,0.09)] sm:p-4`}
      >
        <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="relative aspect-[16/11] overflow-hidden bg-[#DBCBBA] sm:col-span-7 sm:aspect-auto sm:min-h-[260px]">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 520px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-between py-2 pr-1 sm:col-span-5">
            <div>
              <span className="inline-block border border-[#8D382C]/35 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#8D382C] uppercase">
                {item.note}
              </span>
              <h3 className="font-display mt-3 text-[1.85rem] leading-[0.98] font-semibold text-[#392A22] uppercase">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#392A22]/85">
                {item.subtitle}
              </p>
            </div>
            {/* Decorative crimson running-stitch line */}
            <div className="mt-6 flex items-center gap-2 text-[#8D382C]/70">
              <span className="h-px flex-1 border-t-2 border-dashed border-[#8D382C]/55" />
              <span className="font-hand text-base text-[#8D382C]">
                handwoven
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  if (item.variant === "signboard") {
    return (
      <motion.article
        {...motionProps}
        className={`${item.spanClass} group relative border border-[#392A22]/25 bg-[#A34D3A] p-4 text-[#FFF1D6] shadow-[3px_4px_0px_rgba(57,42,34,0.12)]`}
      >
        <div className="flex h-full flex-col justify-between border border-[#FFF1D6]/30 p-3">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#392A22]/20">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#F9DFA9] uppercase">
                {item.note}
              </span>
              <h3 className="font-display mt-1 text-[1.65rem] leading-none font-medium text-[#FFF1D6] uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#FFF1D6]/88">
                {item.subtitle}
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  if (item.variant === "jharokha") {
    return (
      <motion.article
        {...motionProps}
        className={`${item.spanClass} group flex flex-col border border-[#392A22]/25 bg-[#465032] p-4 text-[#FFF1D6] shadow-[3px_4px_0px_rgba(57,42,34,0.1)]`}
      >
        {/* Inner Jharokha arched photo window */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[999px] border-2 border-[#FFF1D6]/35 bg-[#392A22]/20">
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 340px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-4 flex flex-1 flex-col justify-between text-center">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#F9DFA9] uppercase">
              {item.note}
            </span>
            <h3 className="font-display mt-1 text-[1.55rem] leading-none font-medium uppercase">
              {item.title}
            </h3>
          </div>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#FFF1D6]/85">
            {item.subtitle}
          </p>
        </div>
      </motion.article>
    );
  }

  if (item.variant === "brass-folio") {
    return (
      <motion.article
        {...motionProps}
        className={`${item.spanClass} group flex flex-col justify-between border border-[#C49750] bg-[#FFF1D6] p-3.5 shadow-[3px_4px_0px_rgba(57,42,34,0.09)]`}
      >
        <div className="border border-[#C49750]/65 p-2.5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#DBCBBA]">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 340px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8D382C] uppercase">
              {item.note}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 border border-[#C49750]" />
          </div>
          <h3 className="font-display mt-1.5 text-[1.55rem] leading-none font-semibold text-[#392A22] uppercase">
            {item.title}
          </h3>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#392A22]/85">
            {item.subtitle}
          </p>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      {...motionProps}
      className={`${item.spanClass} group flex flex-col justify-between border-2 border-[#392A22]/25 bg-[#FFF1D6] p-3.5 shadow-[3px_4px_0px_rgba(57,42,34,0.09)]`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#A34D3A]/45 bg-[#DBCBBA]">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 340px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 border-t border-dashed border-[#A34D3A]/45 pt-3">
        <span className="font-hand text-lg leading-none text-[#A34D3A]">
          {item.note}
        </span>
        <h3 className="font-display mt-1 text-[1.55rem] leading-none font-semibold text-[#392A22] uppercase">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.55] text-[#392A22]/85">
          {item.subtitle}
        </p>
      </div>
    </motion.article>
  );
}

export function CraftDiscovery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="crafts"
      className="paper-grain relative bg-[#F5D693] px-5 pt-20 pb-24 sm:px-8 sm:pt-24 sm:pb-28"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="font-display text-[2.45rem] leading-[0.94] font-semibold tracking-[-0.01em] text-[#8D382C] uppercase sm:text-[3.35rem] md:text-[4rem]">
          Many traditions.
          <br />
          Countless stories.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-[1.65] text-[#392A22]/88 sm:text-[16px]">
          Explore the materials, techniques, and people that make every
          handcrafted creation distinct.
        </p>
      </motion.div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:mt-14 md:grid-cols-12 md:gap-6">
        {CRAFT_CATEGORIES.map((item, idx) => (
          <CraftCard key={item.title} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
