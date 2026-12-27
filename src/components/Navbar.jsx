import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "documents", label: "Documents" },
  { id: "chat", label: "Chat" },
  { id: "summary", label: "Summary" },
  { id: "quiz", label: "Quiz" },
  { id: "flashcards", label: "Cards" },
  { id: "planner", label: "Planner" },
  { id: "progress", label: "Progress" },
];

export default function Navbar({ activeSection, apiState, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOnline = apiState === "online";
  const isOffline = apiState === "offline";

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] border-b transition-all duration-300 backdrop-blur-md ${
        scrolled
          ? "border-border bg-ivory/95 shadow-[0_8px_28px_rgba(16,36,33,0.08)]"
          : "border-border/60 bg-linen/85"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5">
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2.5 font-display text-xl font-bold tracking-tight text-cypress"
        >
          <span className="h-8 w-8 text-cypress" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="24" height="24" rx="7" fill="currentColor" />
              <path
                d="M8.5 18.5C8.5 13 13 9.5 19.5 9.5C19.5 15 15 18.5 8.5 18.5Z"
                fill="#E3A024"
              />
              <circle cx="17.5" cy="11.5" r="2.2" fill="#FFFDF8" />
            </svg>
          </span>
          <span>
            Study<span className="text-terracotta">Sphere</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className={`${
            menuOpen
              ? "fixed left-4 right-4 top-[76px] flex flex-col items-stretch rounded-3xl border border-border bg-card p-3 shadow-2xl"
              : "hidden"
          } lg:static lg:flex lg:flex-row lg:items-center lg:gap-0.5 lg:rounded-full lg:border lg:border-border lg:bg-card/80 lg:p-1 lg:shadow-none`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  isActive ? "text-ivory" : "text-muted-foreground hover:text-cypress"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 -z-10 rounded-full bg-cypress"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Tooltip delayDuration={150}>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onOpenCommand}
                className="hidden sm:inline-flex gap-2 rounded-full px-3.5 text-muted-foreground"
              >
                <Command className="h-3.5 w-3.5" />
                <span className="text-xs">Jump</span>
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘K
                </kbd>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Open quick command palette (Ctrl+K)</TooltipContent>
          </Tooltip>

          <Tooltip delayDuration={150}>
            <TooltipTrigger asChild>
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold ${
                  isOnline
                    ? "border-verdigris/35 bg-[#e2f1ee] text-[#136359]"
                    : isOffline
                      ? "border-[#b83227]/35 bg-[#fbe5e3] text-[#b83227]"
                      : "border-border bg-card text-muted-foreground"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOnline
                      ? "status-pulse bg-verdigris shadow-[0_0_0_3px_rgba(26,127,114,0.22)]"
                      : isOffline
                        ? "bg-[#b83227]"
                        : "bg-saffron"
                  }`}
                />
                <span className="hidden sm:inline">
                  {isOnline ? "API Online" : isOffline ? "API Offline" : "Connecting…"}
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              {isOnline
                ? "Connected to Python REST backend"
                : "Start backend with: py backend/backend_api.py"}
            </TooltipContent>
          </Tooltip>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-cypress lg:hidden"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
