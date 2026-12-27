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
    const duration = 680;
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

function tiltMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(900px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-3px)`;
}

function tiltLeave(e) {
  e.currentTarget.style.transform = "";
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
    <section id="overview" className="relative z-10 px-5 py-24">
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
              01 · Dashboard
            </span>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-cypress sm:text-5xl">
              Your learning pulse
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Bento overview synced live with your Python REST backend and SQLite study database.
          </p>
        </motion.div>

        {/* Bento KPI Grid */}
        <div className="mb-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card
                  className="relative h-full overflow-hidden p-6 transition-shadow hover:shadow-xl"
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltLeave}
                >
                  <span className={`absolute inset-x-0 top-0 h-1 ${card.bar}`} />
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-background text-cypress">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="block text-sm font-semibold text-muted-foreground">
                    {card.label}
                  </span>
                  <strong className="my-1.5 block font-display text-4xl font-bold text-cypress">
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

        {/* Bento Focus Bar + Quick Workspace Launchers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Card className="flex flex-col justify-between gap-4 bg-cypress p-6 text-ivory sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="saffron" className="border-none bg-saffron text-cypress">
                  Planner Completion
                </Badge>
                <span className="font-mono text-xs text-linen/70">
                  {completedTasks} / {totalTasks} tasks done
                </span>
              </div>
              <p className="font-display text-xl text-ivory">
                {totalTasks === 0
                  ? "Add a study goal in the Planner to track daily momentum."
                  : completionPct === 100
                    ? "All scheduled tasks complete — awesome focus!"
                    : `You're ${completionPct}% through your current study plan.`}
              </p>
            </div>
            <div className="flex min-w-[200px] items-center gap-3">
              <Progress value={completionPct} className="bg-ivory/15" />
              <span className="font-mono text-sm font-semibold text-saffron">
                {completionPct}%
              </span>
            </div>
          </Card>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {WORKSPACES.map((ws, i) => (
            <motion.a
              key={ws.key}
              href={ws.href}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={tiltMove}
              onMouseLeave={tiltLeave}
              className="group block rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:border-cypress hover:bg-cypress hover:text-ivory hover:shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fbe9e3] font-mono text-xs font-semibold text-[#b94726] transition-colors group-hover:bg-saffron group-hover:text-cypress">
                  {ws.key}
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mb-2 font-display text-2xl font-semibold">{ws.title}</h3>
              <p className="text-sm text-muted-foreground transition-colors group-hover:text-linen/80">
                {ws.desc}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
