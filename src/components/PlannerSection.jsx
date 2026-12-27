import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FILTERS = ["all", "pending", "overdue", "completed"];

const VARIANT_MAP = {
  completed: "verdigris",
  overdue: "terracotta",
  pending: "saffron",
};

export default function PlannerSection({ tasks, onAdd, onToggle, onDelete }) {
  const [taskText, setTaskText] = useState("");
  const [dueDate, setDueDate] = useState(() =>
    new Date().toISOString().split("T")[0]
  );
  const [filter, setFilter] = useState("all");

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : t.status === filter
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;
    const ok = await onAdd(trimmed, dueDate);
    if (ok) setTaskText("");
  };

  return (
    <section id="planner" className="relative z-10 px-4 py-16 sm:px-5 sm:py-24">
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
              07 · Rhythm
            </span>
            <h2 className="font-display text-4xl font-semibold text-cypress sm:text-5xl">
              Study planner
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Schedule revision milestones stored directly in SQLite. Filter with Radix
            tabs to focus on what matters today.
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.35fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-cypress">
                  Add a study task
                </h3>
                <div>
                  <label
                    htmlFor="taskInput"
                    className="mb-1.5 block text-sm font-semibold text-cypress"
                  >
                    Task description
                  </label>
                  <Input
                    id="taskInput"
                    value={taskText}
                    onChange={(e) => setTaskText(e.target.value)}
                    placeholder="e.g., Revise TF-IDF & cosine similarity"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="taskDueInput"
                    className="mb-1.5 block text-sm font-semibold text-cypress"
                  >
                    Due date
                  </label>
                  <Input
                    id="taskDueInput"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Plus className="h-4 w-4" />
                  Add Task to Planner
                </Button>
              </form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <Tabs value={filter} onValueChange={setFilter}>
                  <TabsList>
                    {FILTERS.map((f) => (
                      <TabsTrigger key={f} value={f} className="capitalize">
                        {f}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
                <Badge variant="dark">
                  {filtered.length} {filtered.length === 1 ? "task" : "tasks"}
                </Badge>
              </div>

              <div className="flex flex-col gap-2.5">
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-verdigris">
                      <CalendarDays className="h-6 w-6" />
                    </span>
                    <h4 className="mb-1 font-display text-xl font-semibold text-cypress">
                      No {filter === "all" ? "" : `${filter} `}tasks
                    </h4>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Add a study task on the left or switch tabs to see other milestones.
                    </p>
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {filtered.map((t) => (
                      <motion.div
                        key={t.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.25 }}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background/70 px-3.5 py-3 sm:flex-nowrap sm:px-4 sm:py-3.5 ${
                          t.completed ? "opacity-70" : ""
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onToggle(t.id, !t.completed)}
                            aria-label={t.completed ? "Mark incomplete" : "Mark complete"}
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                              t.completed
                                ? "border-verdigris bg-verdigris text-ivory"
                                : "border-border bg-card hover:border-verdigris"
                            }`}
                          >
                            {t.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </button>
                          <div className="min-w-0">
                            <div
                              className={`truncate text-sm font-semibold ${
                                t.completed ? "line-through text-muted-foreground" : "text-cypress"
                              }`}
                            >
                              {t.task}
                            </div>
                            <div className="font-mono text-[11px] text-muted-foreground">
                              Due {t.due_date}
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <Badge variant={VARIANT_MAP[t.status] || "saffron"}>
                            {t.status}
                          </Badge>
                          <button
                            type="button"
                            onClick={() => onDelete(t.id)}
                            aria-label="Delete task"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-[#FFF1F2] hover:text-[#E11D48]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
