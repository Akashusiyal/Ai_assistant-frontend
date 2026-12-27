import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Brain, FileText, PenLine, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

function AnimatedNumber({ value = 0, suffix = "" }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = display;
    const end = Number(value) || 0;
    const isFloat = !Number.isInteger(end);
    const startTime = performance.now();
    const duration = 620;
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start + (end - start) * eased;
      setDisplay(isFloat ? Number(next.toFixed(1)) : Math.round(next));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <>
      {Number.isInteger(display) ? display.toLocaleString() : display.toFixed(1)}
      {suffix}
    </>
  );
}

const WORKSPACES = [
  {
    key: "A",
    href: "#chat",
    title: "Ask your notes",
    desc: "Find grounded sentences answering your question using cosine similarity.",
  },
  {
    key: "B",
    href: "#summary",
    title: "Distill key takeaways",
    desc: "Extract a crisp revision brief scaled between 3 and 15 top-weighted sentences.",
  },
  {
    key: "C",
    href: "#quiz",
    title: "Challenge memory",
    desc: "Auto-generated MCQs graded server-side and logged straight into progress.",
  },
];

export default function OverviewSection({ overview }) {
  const m = overview?.metrics || {};
  const doc = overview?.document || {};
  const totalTasks = m.total_tasks || 0;
  const completedTasks = m.completed_tasks || 0;
  const completionPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const kpis = [
    {
      label: "Documents Loaded",
      value: m.documents_loaded || 0,
      sub: doc.loaded ? doc.file_name : "Waiting for a PDF",
      bar: "bg-terracotta",
      icon: FileText,
    },
    {
      label: "Words Available",
      value: m.word_count || 0,
      sub: "Indexed for Q&A & quizzes",
      bar: "bg-verdigris",
      icon: PenLine,
    },
    {
      label: "Quizzes Completed",
      value: m.total_quizzes || 0,
      sub: m.total_quizzes ? `Best score: ${m.best_score}%` : "Best score: —%",
      bar: "bg-saffron",
      icon: Brain,
    },
    {
      label: "Average Score",
      value: m.average_score || 0,
      suffix: "%",
      sub: `${(m.pending_tasks || 0) + (m.overdue_tasks || 0)} active tasks`,
      bar: "bg-cypress",
      icon: Target,
    },
  ];

  return (
    <section id="overview" className="relative z-10 px-4 py-16 sm:px-5 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-11 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
              01 · Dashboard
            </span>
            <h2 className="font-display text-3xl font-bold text-cypress sm:text-5xl">
              Your learning pulse
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Bento overview synced live with your Python REST backend and SQLite study database.
          </p>
        </motion.div>

        <div className="mb-5 grid grid-cols-1 gap-4 sm:mb-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {kpis.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="crisp-lift relative h-full overflow-hidden p-5 hover:border-border hover:shadow-lg sm:p-6">
                  <span className={`absolute inset-x-0 top-0 h-1 ${card.bar}`} />
              <span className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] sm:mb-4 sm:h-11 sm:w-11">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="block text-sm font-semibold text-muted-foreground">
                    {card.label}
                  </span>
                  <strong className="my-1 block font-display text-3xl font-bold text-cypress sm:my-1.5 sm:text-4xl">
                    <AnimatedNumber value={card.value} suffix={card.suffix} />
                  </strong>
                  <span
                    className="block truncate font-mono text-xs text-muted-foreground"
                    title={card.sub}
                  >
                    {card.sub}
                  </span>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 sm:mb-6"
        >
          <Card className="flex flex-col justify-between gap-4 bg-cypress p-5 text-ivory sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-[#2563EB] text-white">
                  Planner Completion
                </Badge>
                <span className="font-mono text-xs text-[#CBD5E1]">
                  {completedTasks} / {totalTasks} tasks done
                </span>
              </div>
              <p className="font-display text-lg font-semibold text-white sm:text-xl">
                {totalTasks === 0
                  ? "Add a study goal in the Planner to track daily momentum."
                  : completionPct === 100
                    ? "All scheduled tasks complete — awesome focus!"
                    : `You're ${completionPct}% through your current study plan.`}
              </p>
            </div>
            <div className="flex w-full items-center gap-3 sm:w-auto sm:min-w-[200px]">
              <Progress value={completionPct} className="bg-white/15" />
              <span className="font-mono text-sm font-semibold text-[#60A5FA]">
                {completionPct}%
              </span>
            </div>
          </Card>
        </motion.div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {WORKSPACES.map((ws, i) => (
            <motion.a
              key={ws.key}
              href={ws.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="crisp-lift group block rounded-2xl border border-border bg-white p-5 hover:border-[#2563EB] hover:bg-[#0F172A] hover:text-white hover:shadow-xl sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between sm:mb-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] font-mono text-xs font-semibold text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                  {ws.key}
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mb-1.5 font-display text-xl font-bold sm:mb-2 sm:text-2xl">
                {ws.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-linen/85">
                {ws.desc}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
