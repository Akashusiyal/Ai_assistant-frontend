import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const COUNTS = [3, 5, 7, 10];

export default function QuizSection({
  activeQuiz,
  quizResult,
  onGenerate,
  onSubmit,
}) {
  const [count, setCount] = useState(5);
  const [answers, setAnswers] = useState({});
  const [generating, setGenerating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setAnswers({});
  }, [activeQuiz?.quiz_id]);

  const answeredCount = activeQuiz
    ? activeQuiz.questions.filter((_, i) => Boolean(answers[i])).length
    : 0;
  const answerPct = activeQuiz
    ? Math.round((answeredCount / activeQuiz.total) * 100)
    : 0;

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      await onGenerate(count);
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!activeQuiz) return;
    const list = activeQuiz.questions.map((_, i) => answers[i] || "");
    setSubmitting(true);
    try {
      await onSubmit(list);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="quiz" className="relative z-10 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-11 flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              05 · Assessment
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cypress sm:text-5xl">
              Quiz center
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Every submitted quiz is graded server-side and automatically recorded in your
            SQLite progress history.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card className="p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Questions
                </span>
                <div className="inline-flex gap-1 rounded-full border border-border bg-background p-1">
                  {COUNTS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCount(c)}
                      className={`min-w-[40px] rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                        count === c
                          ? "bg-cypress text-ivory"
                          : "text-muted-foreground hover:text-cypress"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <Button onClick={handleGenerate} disabled={generating}>
                {generating ? "Generating…" : "Generate New Quiz"}
              </Button>
            </div>

            {!activeQuiz && !quizResult && (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-verdigris">
                  <Brain className="h-6 w-6" />
                </span>
                <h4 className="mb-1 font-display text-xl font-semibold text-cypress">
                  Ready to test yourself?
                </h4>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Pick a question count and hit <strong>Generate New Quiz</strong> to
                  create fill-in-the-blank MCQs from your notes.
                </p>
              </div>
            )}

            {activeQuiz && !quizResult && (
              <form onSubmit={handleSubmit}>
                <div className="mb-5 flex items-center gap-4">
                  <Progress value={answerPct} />
                  <span className="shrink-0 font-mono text-xs font-semibold text-muted-foreground">
                    {answeredCount}/{activeQuiz.total} answered
                  </span>
                </div>

                {activeQuiz.questions.map((q, i) => (
                  <motion.div
                    key={`${activeQuiz.quiz_id}-${i}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    className="mb-4 rounded-2xl border border-border bg-background/70 p-5"
                  >
                    <Badge variant="terracotta" className="mb-2.5">
                      Question {i + 1} of {activeQuiz.total}
                    </Badge>
                    <p className="mb-4 font-display text-lg leading-snug text-cypress">
                      {q.question}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const selected = answers[i] === opt;
                        return (
                          <label
                            key={opt}
                            className={`flex cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] px-4 py-3 text-sm font-medium transition-all ${
                              selected
                                ? "border-verdigris bg-[#e2f1ee] font-semibold text-[#136359]"
                                : "border-border bg-card hover:border-cypress"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q_${i}`}
                              value={opt}
                              checked={selected}
                              onChange={() =>
                                setAnswers((prev) => ({ ...prev, [i]: opt }))
                              }
                              className="accent-[#1A7F72]"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}

                <Button type="submit" size="lg" disabled={submitting} className="mt-2">
                  {submitting ? "Grading…" : "Submit & Save Score"}
                </Button>
              </form>
            )}

            {quizResult && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-cypress to-[#19413b] p-7 text-ivory">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-linen/70">
                      Quiz Recorded in SQLite
                    </span>
                    <div className="mt-1 font-display text-5xl font-bold text-saffron">
                      {quizResult.score} / {quizResult.total}
                    </div>
                    <p className="mt-1.5 text-sm text-linen/85">
                      Accuracy: <strong>{quizResult.percentage}%</strong>
                      {quizResult.percentage >= 70
                        ? " · Fantastic recall!"
                        : " · Keep reviewing your flashcards!"}
                    </p>
                  </div>
                  <Button variant="saffron" onClick={handleGenerate}>
                    <RotateCcw className="h-4 w-4" />
                    Take Another Quiz
                  </Button>
                </div>

                <div className="space-y-3">
                  {quizResult.results.map((r, i) => (
                    <div
                      key={i}
                      className={`rounded-2xl border p-4 text-sm ${
                        r.is_correct
                          ? "border-l-4 border-border border-l-verdigris bg-[#e2f1ee]"
                          : "border-l-4 border-border border-l-[#b83227] bg-[#fbe5e3]"
                      }`}
                    >
                      <p className="flex items-center gap-1.5 font-medium text-cypress">
                        {r.is_correct ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-verdigris" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-[#b83227]" />
                        )}
                        <strong>Question {i + 1}:</strong> {r.question}
                      </p>
                      <p className="mt-1 text-cypress/85">
                        Your answer: <strong>{r.selected}</strong>
                      </p>
                      {!r.is_correct && (
                        <p className="text-cypress/85">
                          Correct answer: <strong>{r.correct}</strong>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
