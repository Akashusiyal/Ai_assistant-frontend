import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  FileText,
  Layers,
  MessageSquareText,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const JUMP_ITEMS = [
  { id: "overview", label: "Overview Dashboard", group: "Jump to", icon: Sparkles },
  { id: "documents", label: "My Documents & PDF Upload", group: "Jump to", icon: FileText },
  { id: "chat", label: "Study Chat Q&A", group: "Jump to", icon: MessageSquareText },
  { id: "summary", label: "Notes Summary Studio", group: "Jump to", icon: BookOpen },
  { id: "quiz", label: "Quiz Center", group: "Jump to", icon: Brain },
  { id: "flashcards", label: "3D Flashcards", group: "Jump to", icon: Layers },
  { id: "planner", label: "Study Planner", group: "Jump to", icon: CalendarDays },
  { id: "progress", label: "Progress Analytics", group: "Jump to", icon: TrendingUp },
];

export default function CommandPalette({ open, onOpenChange, onLoadSample }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const actions = [
    {
      id: "load-sample",
      label: "Load Sample NLP Study Guide",
      group: "Quick Actions",
      icon: Sparkles,
      run: () => {
        onOpenChange(false);
        onLoadSample();
      },
    },
    ...JUMP_ITEMS.map((item) => ({
      ...item,
      run: () => {
        onOpenChange(false);
        document.querySelector(`#${item.id}`)?.scrollIntoView({ behavior: "smooth" });
      },
    })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Search className="h-5 w-5 text-terracotta" />
            Quick Command
          </DialogTitle>
          <DialogDescription>
            Jump to any section or run a study action with your keyboard.
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-3">
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section or action…"
            className="rounded-full bg-secondary/40"
          />
        </div>

        <div className="max-h-72 overflow-y-auto px-3 pb-4">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No matching sections or commands.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="group flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:bg-secondary/70"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-background text-verdigris group-hover:bg-terracotta group-hover:text-ivory transition-colors">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </span>
                  <span className="flex items-center gap-2">
                    <Badge variant={item.group === "Quick Actions" ? "saffron" : "outline"}>
                      {item.group}
                    </Badge>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
