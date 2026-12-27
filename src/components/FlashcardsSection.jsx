import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import StudyGuideAccordion from "@/components/StudyGuideAccordion";

export default function FlashcardsSection({ cards, onGenerate }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [cards]);

  const hasCards = cards.length > 0;
  const current = hasCards ? cards[index] : null;
  const pct = hasCards ? ((index + 1) / cards.length) * 100 : 0;

  const flip = () => {
    if (!hasCards) return;
    setFlipped((f) => !f);
  };

  const prev = () => {
    if (index > 0) {
      setIndex((i) => i - 1);
      setFlipped(false);
    }
  };

  const next = () => {
    if (index < cards.length - 1) {
      setIndex((i) => i + 1);
      setFlipped(false);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await onGenerate();
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      flip();
    } else if (e.code === "ArrowLeft") {
      prev();
    } else if (e.code === "ArrowRight") {
      next();
    }
  };

  return (
    <section
      id="flashcards"
      className="relative z-10 border-y border-border bg-secondary/75 px-5 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              06 · Active Recall
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cypress sm:text-5xl">
              3D flashcards
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Click the card (or press{" "}
            <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-xs">
              Space
            </kbd>
            ) to flip, and use arrow keys to step through your deck.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 flex items-center gap-4">
            <Badge variant="dark">
              {hasCards ? `Card ${index + 1} / ${cards.length}` : "Deck empty"}
            </Badge>
            <Progress value={pct} />
            <Button variant="verdigris" size="sm" onClick={handleGenerate} disabled={loading}>
              {loading ? "Building…" : "Create Deck"}
            </Button>
          </div>

          <div
            className="flashcard-scene mb-6 cursor-pointer outline-none"
            tabIndex={0}
            role="button"
            aria-label="Flip flashcard"
            onClick={flip}
            onKeyDown={handleKeyDown}
          >
            <motion.div
              className="flashcard-3d"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
            >
              <div className="flash-face flex flex-col items-center justify-between rounded-[2rem] border-2 border-border bg-card p-8 text-center text-cypress shadow-[0_24px_60px_rgba(16,36,33,0.12)] sm:p-10">
                <Badge variant="saffron">
                  {current ? `Clue: ${current.clue}` : "Prompt"}
                </Badge>
                <p className="max-w-xl font-display text-xl leading-relaxed sm:text-2xl">
                  {current
                    ? current.front
                    : "Click Create Deck to transform your PDF into interactive recall cards."}
                </p>
                <span className="font-mono text-xs text-muted-foreground">
                  Tap card to reveal answer ↻
                </span>
              </div>

              <div className="flash-face flash-back flex flex-col items-center justify-between rounded-[2rem] border-2 border-verdigris/45 bg-gradient-to-br from-cypress to-[#19443e] p-8 text-center text-ivory shadow-[0_24px_60px_rgba(16,36,33,0.28)] sm:p-10">
                <Badge className="bg-verdigris text-ivory">Answer from your notes</Badge>
                <p className="max-w-xl font-display text-xl leading-relaxed sm:text-2xl">
                  {current
                    ? current.back
                    : "The complete source sentence will appear here."}
                </p>
                <span className="font-mono text-xs text-linen/65">
                  Tap to return to prompt ↺
                </span>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" onClick={prev} disabled={!hasCards || index === 0}>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button onClick={flip} disabled={!hasCards}>
              <RotateCw className="h-4 w-4" />
              Flip Card
            </Button>
            <Button
              variant="outline"
              onClick={next}
              disabled={!hasCards || index >= cards.length - 1}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        <StudyGuideAccordion />
      </div>
    </section>
  );
}
