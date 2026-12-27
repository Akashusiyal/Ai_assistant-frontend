import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export default function SummarySection({ summaryData, onGenerate, onDownload }) {
  const [sentences, setSentences] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await onGenerate(sentences);
    } finally {
      setLoading(false);
    }
  };

  const highlights = summaryData?.highlights?.length
    ? summaryData.highlights
    : summaryData?.summary
      ? [summaryData.summary]
      : [];

  return (
    <section id="summary" className="section-dark relative z-10 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-11 flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
              04 · Synthesis
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
              Notes summary
            </h2>
          </div>
          <p className="max-w-md text-sm text-linen/75 sm:text-base">
            Dial the detail level with our accessible slider and synthesize extractive
            revision notes weighted by TF-IDF importance.
          </p>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
            <div className="rounded-3xl border border-ivory/15 bg-ivory/[0.06] p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-ivory">Summary Length</span>
                <span className="rounded-full bg-saffron/20 px-3 py-1 font-mono text-xs font-semibold text-saffron">
                  {sentences} sentences
                </span>
              </div>
              <Slider
                value={[sentences]}
                min={3}
                max={15}
                step={1}
                onValueChange={(val) => setSentences(val[0])}
                aria-label="Summary sentence count"
              />
              <div className="mt-2.5 flex justify-between font-mono text-[11px] text-linen/55">
                <span>Crisp (3)</span>
                <span>Balanced (9)</span>
                <span>Detailed (15)</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <Button
                variant="saffron"
                size="lg"
                onClick={handleGenerate}
                disabled={loading}
              >
                <Sparkles className="h-4 w-4" />
                {loading ? "Synthesizing…" : "Generate Revision Summary"}
              </Button>
              <Button
                variant="ghost-light"
                onClick={onDownload}
                disabled={!summaryData?.summary}
              >
                <Download className="h-4 w-4" />
                Download .txt Notes
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-ivory/10 bg-ivory/[0.06] p-4">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/60">
                  Selected
                </span>
                <strong className="font-mono text-lg text-saffron">
                  {summaryData?.sentence_count || "—"}
                </strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/60">
                  Source
                </span>
                <strong className="font-mono text-lg text-saffron">
                  {summaryData?.original_sentences || "—"}
                </strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/60">
                  Density
                </span>
                <strong className="font-mono text-lg text-saffron">
                  {summaryData?.compression_ratio
                    ? `${summaryData.compression_ratio}%`
                    : "—"}
                </strong>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-[2rem] bg-ivory text-cypress shadow-[0_30px_70px_rgba(0,0,0,0.34)]"
          >
            <div className="flex items-center gap-2 border-b border-border bg-secondary px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
              <span className="h-2.5 w-2.5 rounded-full bg-saffron" />
              <span className="h-2.5 w-2.5 rounded-full bg-verdigris" />
              <span className="ml-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Revision Brief
              </span>
            </div>

            <div className="min-h-[290px] p-7 text-[0.98rem] leading-relaxed">
              {highlights.length === 0 ? (
                <p className="text-muted-foreground">
                  Choose how many sentences you'd like and click{" "}
                  <strong>Generate Revision Summary</strong> to distill the core ideas
                  from your document.
                </p>
              ) : (
                highlights.map((line, i) => (
                  <motion.div
                    key={`${i}-${line.slice(0, 14)}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    className="grid grid-cols-[28px_1fr] gap-3 border-b border-dashed border-border py-3 last:border-none"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e2f1ee] font-mono text-xs font-semibold text-[#136359]">
                      {i + 1}
                    </span>
                    <span>{line}</span>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
