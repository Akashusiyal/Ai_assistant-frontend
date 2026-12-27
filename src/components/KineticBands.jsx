import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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

  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const xRight = useTransform(scrollYProgress, [0, 1], [-220, 40]);

  return (
    <div ref={ref} className="relative z-10 overflow-hidden select-none border-y border-cypress/15">
      <div className="bg-saffron py-3 text-cypress">
        <motion.div
          style={{ x: xLeft }}
          className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-semibold tracking-[0.14em]"
        >
          {[...TOP_WORDS, ...TOP_WORDS, ...TOP_WORDS].map((w, i) => (
            <span key={`t-${i}`} className="inline-flex items-center gap-8">
              <span>{w}</span>
              <span className="text-[#9b3d1e]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="bg-cypress py-2.5 text-linen/85">
        <motion.div
          style={{ x: xRight }}
          className="flex w-max items-center gap-8 whitespace-nowrap font-display text-sm italic tracking-wide"
        >
          {[...BOTTOM_WORDS, ...BOTTOM_WORDS, ...BOTTOM_WORDS].map((w, i) => (
            <span key={`b-${i}`} className="inline-flex items-center gap-8">
              <span>{w}</span>
              <span className="text-saffron">•</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
