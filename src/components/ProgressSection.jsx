import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProgressSection({ progress }) {
  const cardRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  const scores = progress?.scores || [];

  const W = 760;
  const H = 260;
  const padL = 48;
  const padR = 26;
  const padT = 22;
  const padB = 38;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const pts = scores.map((s, idx) => ({
    ...s,
    index: idx + 1,
    x:
      scores.length === 1
        ? padL + innerW / 2
        : padL + (idx / (scores.length - 1)) * innerW,
    y:
      padT +
      innerH -
      (Math.max(0, Math.min(100, s.percentage)) / 100) * innerH,
  }));

  const lineD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaD =
    pts.length > 0
      ? `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${padT + innerH} L ${pts[0].x.toFixed(1)} ${padT + innerH} Z`
      : "";

  const handleDotEnter = (e, p) => {
    const cardRect = cardRef.current.getBoundingClientRect();
    const dotRect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      x: dotRect.left - cardRect.left + dotRect.width / 2,
      y: dotRect.top - cardRect.top,
      text: `#${p.index} · ${p.quiz_date} · ${p.score}/${p.total} (${p.percentage}%)`,
    });
  };

  return (
    <section
      id="progress"
      className="relative z-10 border-t border-border bg-secondary/75 px-4 py-16 sm:px-5 sm:py-24"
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
              08 · Analytics
            </span>
            <h2 className="font-display text-4xl font-semibold text-cypress sm:text-5xl">
              My progress
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-base">
            Every quiz attempt plotted as an interactive trend line. Hover any point to
            inspect the exact date and score.
          </p>
        </motion.div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Average Score", value: `${progress?.average_score || 0}%` },
            { label: "Best Score", value: `${progress?.best_score || 0}%` },
            { label: "Latest Attempt", value: `${progress?.latest_score || 0}%` },
            { label: "Total Quizzes", value: progress?.total_quizzes || 0 },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Card className="p-5">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </span>
                <strong className="mt-1 block font-display text-3xl font-bold text-cypress">
                  {stat.value}
                </strong>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <Card ref={cardRef} className="relative p-4 sm:p-8">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-cypress">
                Quiz Accuracy Trend
              </h3>
              <Badge variant="verdigris">Live from SQLite</Badge>
            </div>

            {scores.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-verdigris">
                  <TrendingUp className="h-6 w-6" />
                </span>
                <h4 className="mb-1 font-display text-xl font-semibold text-cypress">
                  No quiz data yet
                </h4>
                <p className="max-w-sm text-sm text-muted-foreground">
                  Finish a quiz above to see your learning curve drawn here.
                </p>
              </div>
            ) : (
              <div className="touch-scroll overflow-x-auto pb-1">
              <svg
                className="h-[230px] w-full min-w-[440px] overflow-visible sm:h-[270px] sm:min-w-0"
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label="Quiz accuracy line chart"
              >
                <defs>
                  <linearGradient id="areaGradShadcn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[0, 25, 50, 75, 100].map((val) => {
                  const y = padT + innerH - (val / 100) * innerH;
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="11"
                      >
                        {val}%
                      </text>
                    </g>
                  );
                })}

                <path d={areaD} fill="url(#areaGradShadcn)" />
                <motion.path
                  d={lineD}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />

                {pts.map((p) => (
                  <g key={p.id ?? p.index}>
                    <text
                      x={p.x}
                      y={H - 12}
                      textAnchor="middle"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="11"
                    >
                      Q{p.index}
                    </text>
                    <circle
                      className="chart-dot"
                      cx={p.x}
                      cy={p.y}
                      r={6}
                      onMouseEnter={(e) => handleDotEnter(e, p)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  </g>
                ))}
              </svg>
              </div>
            )}

            {tooltip && (
              <div
                style={{ left: tooltip.x, top: tooltip.y }}
                role="tooltip"
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[120%] whitespace-nowrap rounded-lg bg-cypress px-3 py-1.5 font-mono text-[11px] text-ivory shadow-lg"
              >
                {tooltip.text}
              </div>
            )}
          </Card>
        </motion.div>

        <Card className="p-6 sm:p-8">
          <h3 className="mb-4 font-display text-2xl font-semibold text-cypress">
            Attempt History
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {scores.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-muted-foreground">
                      Complete your first quiz to populate history.
                    </td>
                  </tr>
                ) : (
                  scores
                    .slice()
                    .reverse()
                    .map((s, idx) => {
                      const variant =
                        s.percentage >= 70
                          ? "verdigris"
                          : s.percentage >= 40
                            ? "saffron"
                            : "terracotta";
                      return (
                        <tr
                          key={s.id ?? idx}
                          className="border-b border-border last:border-none hover:bg-background/60"
                        >
                          <td className="px-4 py-3 font-semibold text-cypress">
                            #{scores.length - idx}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs">{s.quiz_date}</td>
                          <td className="px-4 py-3">{s.score}</td>
                          <td className="px-4 py-3">{s.total}</td>
                          <td className="px-4 py-3">
                            <Badge variant={variant}>{s.percentage}%</Badge>
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
