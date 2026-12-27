import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const TOP_WORDS = [
  "PDF EXTRACTION",
  "TF-IDF SUMMARIES",
  "COSINE SIMILARITY Q&A",
  "SHADCN / RADIX UI",
  "ADAPTIVE QUIZZES",
  "3D FLASHCARDS",
  "SQLITE ANALYTICS",
];

const BOTTOM_WORDS = [
  "ACTIVE RECALL",
  "SPACED REVISION",
  "FRAMER MOTION SCROLL",
  "FAST LOCAL PYTHON API",
  "INSTANT KEYWORD CLOUD",
  "KEYBOARD SHORTCUTS",
];

export default function KineticBands() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  const xLeft = useTransform(smooth, [0, 1], [0, -180]);
  const xRight = useTransform(smooth, [0, 1], [-160, 20]);

  return (
    <div
      ref={ref}
      className="relative z-10 select-none overflow-hidden border-y border-border"
    >
      <div className="bg-white py-3 text-[#0F172A]">
        <motion.div
          style={{ x: xLeft }}
          className="flex w-max items-center gap-6 whitespace-nowrap font-mono text-[11px] font-semibold tracking-[0.1em] sm:gap-8 sm:text-xs"
        >
          {[...TOP_WORDS, ...TOP_WORDS, ...TOP_WORDS].map((w, i) => (
            <span key={`t-${i}`} className="inline-flex items-center gap-6 sm:gap-8">
              <span>{w}</span>
              <span className="text-[#2563EB]">●</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="bg-[#0F172A] py-2.5 text-[#CBD5E1]">
        <motion.div
          style={{ x: xRight }}
          className="flex w-max items-center gap-6 whitespace-nowrap font-sans text-xs font-medium tracking-wide sm:gap-8 sm:text-sm"
        >
          {[...BOTTOM_WORDS, ...BOTTOM_WORDS, ...BOTTOM_WORDS].map((w, i) => (
            <span key={`b-${i}`} className="inline-flex items-center gap-6 sm:gap-8">
              <span>{w}</span>
              <span className="text-[#38BDF8]">/</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
