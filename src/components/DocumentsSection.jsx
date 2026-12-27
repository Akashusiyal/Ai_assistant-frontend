import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Eye, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DocumentsSection({
  documentData,
  uploading,
  onUploadFile,
  onLoadSample,
  onRemoveDoc,
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) onUploadFile(file);
  };

  return (
    <section
      id="documents"
      className="relative z-10 border-y border-border bg-secondary/75 px-5 py-24"
    >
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
              02 · Library
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cypress sm:text-5xl">
              My documents
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Drop a study PDF here. Text is extracted on the backend with PyPDF and indexed
            for chat, summaries, quizzes, and flashcards.
          </p>
        </motion.div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.12fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => inputRef.current?.click()}
            onDragEnter={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragOver(false);
            }}
            onDrop={handleDrop}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-dashed p-10 text-center transition-all duration-300 ${
              dragOver
                ? "scale-[1.01] border-terracotta bg-[#fbe9e3]"
                : "border-border bg-card hover:-translate-y-1 hover:border-terracotta hover:bg-[#fbe9e3]/50"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadFile(file);
                e.target.value = "";
              }}
            />

            <svg viewBox="0 0 64 64" fill="none" className="mb-1 h-16 w-16" aria-hidden="true">
              <rect
                x="12"
                y="8"
                width="40"
                height="48"
                rx="8"
                fill="#FCEAE4"
                stroke="#D95D39"
                strokeWidth="2"
              />
              <path
                d="M22 26h20M22 34h14M22 42h10"
                stroke="#D95D39"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="46" cy="46" r="11" fill="#102421" />
              <path
                d="M46 51V41m0 0-4 4m4-4 4 4"
                stroke="#FFFDF8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h3 className="font-display text-2xl font-semibold text-cypress">
              Drop your PDF here
            </h3>
            <p className="mb-2 text-sm text-muted-foreground">
              or click to browse your device (max 25 MB, text-based PDFs)
            </p>

            <div className="flex flex-wrap justify-center gap-2.5">
              <Button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
              >
                Choose PDF File
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadSample();
                }}
              >
                <Sparkles className="h-4 w-4 text-saffron" />
                Load Sample Guide
              </Button>
            </div>

            {uploading && (
              <div className="mt-4 w-full max-w-xs">
                <div className="upload-indeterminate relative mb-1.5 h-1.5 overflow-hidden rounded-full bg-[#fbe9e3]" />
                <span className="font-mono text-xs text-[#b94726]">
                  Extracting text &amp; indexing keywords…
                </span>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="h-full p-7">
              {!documentData?.loaded ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-verdigris">
                    <BookOpen className="h-6 w-6" />
                  </span>
                  <h4 className="mb-1 font-display text-xl font-semibold text-cypress">
                    No document active
                  </h4>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Upload a lecture PDF or load our built-in NLP sample guide to unlock
                    every study tool.
                  </p>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Badge variant="verdigris" className="mb-2">
                        Indexed &amp; Ready
                      </Badge>
                      <h3 className="break-all font-display text-2xl font-semibold text-cypress">
                        {documentData.file_name}
                      </h3>
                    </div>
                    <Button variant="destructive" size="sm" onClick={onRemoveDoc}>
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-2xl bg-background p-4 sm:grid-cols-4">
                    {[
                      { label: "Pages", value: documentData.page_count },
                      { label: "Words", value: documentData.word_count },
                      { label: "Sentences", value: documentData.sentence_count },
                      { label: "Chars", value: documentData.char_count },
                    ].map((s) => (
                      <div key={s.label}>
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {s.label}
                        </span>
                        <strong className="font-mono text-base font-semibold text-cypress">
                          {Number(s.value || 0).toLocaleString()}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Top TF-IDF Concepts
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(documentData.keywords || []).map((kw) => (
                        <Badge key={kw} variant="saffron">
                          {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-center">
                        <Eye className="h-4 w-4" />
                        Open Full Text Reader Modal
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>{documentData.file_name}</DialogTitle>
                        <DialogDescription>
                          Extracted text preview ({Number(documentData.word_count || 0).toLocaleString()} words indexed)
                        </DialogDescription>
                      </DialogHeader>
                      <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-border bg-background p-5 font-mono text-xs leading-relaxed text-cypress whitespace-pre-wrap">
                        {documentData.preview || "No text available."}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
