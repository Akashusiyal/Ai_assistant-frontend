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
    <section id="summary" className="section-dark relative z-10 px-4 py-16 sm:px-5 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-11 flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <span className="mb-2 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
              04 · Synthesis
            </span>
            <h2 className="font-display text-4xl font-semibold text-white sm:text-5xl">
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
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Summary Length</span>
                <span className="rounded-md bg-[#2563EB]/30 px-2.5 py-1 font-mono text-xs font-semibold text-[#93C5FD]">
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

            <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Selected
                </span>
                <strong className="font-mono text-lg text-[#60A5FA]">
                  {summaryData?.sentence_count || "—"}
                </strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Source
                </span>
                <strong className="font-mono text-lg text-[#60A5FA]">
                  {summaryData?.original_sentences || "—"}
                </strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Density
                </span>
                <strong className="font-mono text-lg text-[#60A5FA]">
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
            className="overflow-hidden rounded-2xl border border-white/15 bg-white text-[#0F172A] shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-border bg-[#F8FAFC] px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              <span className="ml-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Revision Brief
              </span>
            </div>

            <div className="min-h-[240px] p-5 text-[0.95rem] leading-relaxed sm:min-h-[290px] sm:p-7 sm:text-[0.98rem]">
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
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#EFF6FF] font-mono text-xs font-semibold text-[#1D4ED8]">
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
