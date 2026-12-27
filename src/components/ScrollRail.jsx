import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const SECTIONS = [
  { id: "overview", num: "01", label: "Overview" },
  { id: "documents", num: "02", label: "Documents" },
  { id: "chat", num: "03", label: "Study Chat" },
  { id: "summary", num: "04", label: "Summary" },
  { id: "quiz", num: "05", label: "Quiz Center" },
  { id: "flashcards", num: "06", label: "Flashcards" },
  { id: "planner", num: "07", label: "Planner" },
  { id: "progress", num: "08", label: "Progress" },
];

export default function ScrollRail({ activeSection }) {
  return (
    <aside
      aria-label="Section scroll rail"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-border bg-white px-2 py-3 shadow-sm xl:flex"
    >
      {SECTIONS.map((s) => {
        const active = activeSection === s.id;
        return (
          <Tooltip key={s.id} delayDuration={120}>
            <TooltipTrigger asChild>
              <a
                href={`#${s.id}`}
                aria-label={`${s.num} ${s.label}`}
                className={`block rounded-full transition-all duration-200 ${
                  active
                    ? "h-6 w-2 bg-[#2563EB]"
                    : "h-2 w-2 bg-[#CBD5E1] hover:bg-[#0F172A]"
                }`}
              />
            </TooltipTrigger>
            <TooltipContent side="left">
              {s.num} · {s.label}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </aside>
  );
}
