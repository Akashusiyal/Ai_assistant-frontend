import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquareText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const EXAMPLES = [
  { label: "What is NLP?", q: "What is Natural Language Processing?" },
  { label: "Cosine similarity?", q: "How does cosine similarity work?" },
  { label: "Active recall?", q: "Why is active recall effective?" },
];

export default function ChatSection({ history, onAsk, onClear }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const ok = await onAsk(trimmed);
      if (ok) setQuestion("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="chat" className="relative z-10 px-4 py-16 sm:px-5 sm:py-24">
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
              03 · Retrieval Q&amp;A
            </span>
            <h2 className="font-display text-4xl font-semibold text-cypress sm:text-5xl">
              Study chat
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Ask a natural question and inspect the highest-scoring sentences alongside
            their cosine relevance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/45 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Try asking:
                </span>
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => setQuestion(ex.q)}
                    className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#2563EB] hover:text-white"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
              <Button variant="outline" size="sm" onClick={onClear}>
                <Trash2 className="h-3.5 w-3.5" />
                Clear history
              </Button>
            </div>

            <div
              ref={feedRef}
              aria-live="polite"
              className="flex max-h-[460px] min-h-[260px] flex-col gap-5 overflow-y-auto p-6"
            >
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-verdigris">
                    <MessageSquareText className="h-6 w-6" />
                  </span>
                  <h4 className="mb-1 font-display text-xl font-semibold text-cypress">
                    Ask your first question
                  </h4>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Relevant passages extracted from your PDF will appear here with match
                    percentages.
                  </p>
                </div>
              ) : (
                history.map((item) => (
                  <motion.div
                    key={item.id || item.question}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col gap-2.5"
                  >
                    <div className="max-w-[92%] self-end rounded-2xl rounded-br-sm bg-cypress px-4 py-2.5 text-sm text-ivory shadow-sm sm:max-w-[78%] sm:px-5 sm:py-3">
                      {item.question}
                    </div>
                    <div className="max-w-[96%] self-start rounded-2xl rounded-bl-sm border border-border bg-background p-3.5 text-sm sm:max-w-[88%] sm:p-4">
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        From your notes
                      </span>
                      {item.matches?.length > 0 ? (
                        <div className="space-y-2.5">
                          {item.matches.map((m, i) => (
                            <div
                              key={i}
                              className="rounded-xl border-l-[3px] border-verdigris bg-card px-3.5 py-2.5"
                            >
                              <div className="mb-1 flex items-center justify-between gap-4">
                                <span className="font-mono text-[10px] font-semibold uppercase text-verdigris">
                                  Match #{i + 1}
                                </span>
                                <Badge variant="verdigris">{m.relevance}% match</Badge>
                              </div>
                              <p className="text-foreground">{m.sentence}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p>{item.answer}</p>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 border-t border-border bg-card px-4 py-3.5 sm:flex-row sm:gap-3 sm:px-6 sm:py-4"
            >
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask anything inside your uploaded notes…"
                className="flex-1 rounded-full bg-background px-5"
                required
              />
              <Button type="submit" disabled={loading}>
                <span>{loading ? "Searching…" : "Search Notes"}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
