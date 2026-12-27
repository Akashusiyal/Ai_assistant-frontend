import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Command, Sparkles, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection({ overview, onLoadSample, onOpenCommand }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mainY = useTransform(scrollYProgress, [0, 1], [0, -76]);
  const mainRotate = useTransform(scrollYProgress, [0, 1], [0, -2.5]);
  const scoreY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const flashY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.45]);

  const doc = overview?.document;
  const metrics = overview?.metrics;

  return (
    <section id="hero" ref={heroRef} className="hero-section px-5 pb-14 pt-16 sm:pt-20">
      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <motion.div
          style={{ y: copyY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ivory/20 bg-ivory/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#e9dec9]">
            <span className="h-2 w-2 rounded-full bg-saffron shadow-[0_0_12px_#E3A024]" />
            React + shadcn/ui · Python REST Backend
          </div>

          <h1 className="hero-title mb-6 font-display text-5xl font-semibold leading-[1.03] tracking-[-0.03em] text-ivory sm:text-6xl lg:text-[4.6rem]">
            Turn dense PDFs into <em>calm, active</em> mastery.
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-linen/80 sm:text-lg">
            Upload lecture notes once. Ask grounded questions, synthesize crisp
            summaries, test yourself with adaptive quizzes, flip 3D flashcards, and
            watch your progress curve climb.
          </p>

          <div className="mb-6 flex flex-wrap items-center gap-3.5">
            <Button asChild size="lg">
              <a href="#documents">
                <span>Upload a PDF</span>
                <UploadCloud className="h-4 w-4" />
              </a>
            </Button>
            <Button type="button" variant="ghost-light" size="lg" onClick={onLoadSample}>
              <Sparkles className="h-4 w-4 text-saffron" />
              Try Sample NLP Notes
            </Button>
            <Button
              type="button"
              variant="ghost-light"
              size="lg"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex"
            >
              <Command className="h-4 w-4" />
              Quick Jump
            </Button>
          </div>

          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-ivory/15 bg-ivory/10 py-1.5 pl-2 pr-4 text-sm text-linen/90">
            <Badge variant="verdigris" className="border-none bg-verdigris text-ivory">
              Active
            </Badge>
            <span className="truncate">
              {doc?.loaded
                ? `${doc.file_name} (${doc.word_count.toLocaleString()} words ready)`
                : "No PDF loaded yet — drop a file or try the sample guide."}
            </span>
          </div>
        </motion.div>

        <div className="relative flex min-h-[380px] items-center justify-center" aria-hidden="true">
          <motion.div
            style={{ y: mainY, rotate: mainRotate }}
            initial={{ opacity: 0, scale: 0.92, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[360px] rounded-3xl border border-ivory/80 bg-ivory/95 p-6 text-cypress shadow-[0_30px_70px_rgba(0,0,0,0.34)]"
          >
            <div className="mb-3.5 flex items-center justify-between">
              <Badge variant="verdigris">TF-IDF Retrieval</Badge>
              <span className="font-mono text-xs font-semibold text-[#b94726]">
                96.4% match
              </span>
            </div>
            <p className="mb-5 font-display text-[1.08rem] leading-snug text-cypress">
              “Cosine similarity measures the angle between sentence vectors, matching
              your question regardless of length.”
            </p>
            <div className="flex flex-col gap-2">
              <span className="h-2 w-[92%] rounded-full bg-gradient-to-r from-verdigris to-saffron opacity-80" />
              <span className="h-2 w-[74%] rounded-full bg-gradient-to-r from-verdigris to-saffron opacity-65" />
              <span className="h-2 w-[58%] rounded-full bg-gradient-to-r from-verdigris to-saffron opacity-50" />
            </div>
          </motion.div>

          <motion.div
            style={{ y: scoreY }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -right-1 top-6 hidden rounded-2xl border border-saffron/45 bg-[#17342f] px-5 py-4 text-ivory shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:block"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-linen/70">
              Quiz Accuracy
            </span>
            <strong className="block font-display text-3xl leading-tight text-saffron">
              {metrics?.total_quizzes ? `${metrics.average_score}%` : "—%"}
            </strong>
            <span className="text-xs text-[#8ee0d4]">↗ Saved in SQLite</span>
          </motion.div>

          <motion.div
            style={{ y: flashY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -left-2 bottom-6 hidden rounded-2xl bg-terracotta px-4 py-3.5 text-ivory shadow-[0_18px_40px_rgba(217,93,57,0.35)] sm:block"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] opacity-85">
              Active Recall
            </span>
            <div className="mt-2 flex gap-1.5">
              {["Summary", "Quiz", "Cards"].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-ivory/20 px-2.5 py-0.5 text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#overview"
        className="mt-8 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-linen/60 transition-colors hover:text-ivory"
      >
        <span>Scroll to explore</span>
        <span className="relative h-8 w-5 rounded-full border border-linen/45">
          <span className="scroll-wheel absolute left-1/2 top-1.5 h-1.5 w-[3px] -translate-x-1/2 rounded-full bg-saffron" />
        </span>
      </a>
    </section>
  );
}
