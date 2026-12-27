import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Command, Sparkles, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection({ overview, onLoadSample, onOpenCommand }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth spring-damped progress prevents jittery text on wheel scrolling
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  const mainY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const scoreY = useTransform(smoothScroll, [0, 1], [0, 64]);
  const flashY = useTransform(smoothScroll, [0, 1], [0, -72]);
  const copyY = useTransform(smoothScroll, [0, 1], [0, 28]);

  const doc = overview?.document;
  const metrics = overview?.metrics;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-section px-4 pb-12 pt-12 sm:px-5 sm:pb-16 sm:pt-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:min-h-[500px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <motion.div
          style={{ y: copyY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#CBD5E1] sm:mb-6 sm:px-3.5 sm:text-[11px]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
            <span>AI Study Workspace · React &amp; Python API</span>
          </div>

          <h1 className="mb-5 font-display text-[2.2rem] font-bold leading-[1.15] text-ivory sm:mb-6 sm:text-5xl lg:text-[4.1rem]">
            Turn dense PDFs into{" "}
            <span className="hero-accent-word">calm, active</span> mastery.
          </h1>

          <p className="mx-auto mb-7 max-w-xl text-[0.96rem] leading-relaxed text-linen/85 sm:mb-8 sm:text-lg lg:mx-0">
            Upload lecture notes once. Ask grounded questions, synthesize crisp
            summaries, test yourself with adaptive quizzes, flip 3D flashcards, and
            watch your progress curve climb.
          </p>

          <div className="mb-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#documents">
                <span>Upload a PDF</span>
                <UploadCloud className="h-4 w-4" />
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost-light"
              size="lg"
              onClick={onLoadSample}
              className="w-full sm:w-auto"
            >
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

          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-ivory/15 bg-ivory/10 py-1.5 pl-2 pr-4 text-xs text-linen/90 sm:text-sm">
            <Badge variant="verdigris" className="shrink-0 border-none bg-verdigris text-ivory">
              Active
            </Badge>
            <span className="truncate">
              {doc?.loaded
                ? `${doc.file_name} (${doc.word_count.toLocaleString()} words ready)`
                : "No PDF loaded yet — drop a file or try the sample guide."}
            </span>
          </div>
        </motion.div>

        <div
          className="relative flex min-h-[260px] items-center justify-center sm:min-h-[360px]"
          aria-hidden="true"
        >
          <motion.div
            style={{ y: mainY }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[360px] rounded-2xl border border-slate-200 bg-white p-5 text-[#0F172A] shadow-[0_24px_56px_rgba(0,0,0,0.34)] sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <Badge variant="terracotta">TF-IDF Retrieval</Badge>
              <span className="font-mono text-xs font-semibold text-[#059669]">
                96.4% match
              </span>
            </div>
            <p className="mb-4 text-[0.96rem] font-medium leading-relaxed text-[#0F172A] sm:mb-5">
              “Cosine similarity measures the angle between sentence vectors, matching
              your question regardless of length.”
            </p>
            <div className="flex flex-col gap-2">
              <span className="h-2 w-[92%] rounded-full bg-[#2563EB]" />
              <span className="h-2 w-[74%] rounded-full bg-[#60A5FA]" />
              <span className="h-2 w-[58%] rounded-full bg-[#93C5FD]" />
            </div>
          </motion.div>

          <motion.div
            style={{ y: scoreY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-1 top-4 hidden rounded-xl border border-white/15 bg-[#1E293B] px-5 py-3.5 text-white shadow-2xl sm:block"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#94A3B8]">
              Quiz Accuracy
            </span>
            <strong className="block font-display text-3xl font-bold leading-tight text-white">
              {metrics?.total_quizzes ? `${metrics.average_score}%` : "—%"}
            </strong>
            <span className="text-xs text-[#34D399]">↗ Saved in SQLite</span>
          </motion.div>

          <motion.div
            style={{ y: flashY }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-2 bottom-4 hidden rounded-xl bg-[#2563EB] px-4 py-3 text-white shadow-xl sm:block"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-blue-100">
              Active Recall
            </span>
            <div className="mt-1.5 flex gap-1.5">
              {["Summary", "Quiz", "Cards"].map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-white/20 px-2.5 py-0.5 text-xs font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#overview"
        className="mt-8 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-linen/65 transition-colors hover:text-ivory sm:mt-10"
      >
        <span>Scroll to explore</span>
        <span className="relative h-8 w-5 rounded-full border border-linen/45">
          <span className="scroll-wheel absolute left-1/2 top-1.5 h-1.5 w-[3px] rounded-full bg-saffron" />
        </span>
      </a>
    </section>
  );
}
