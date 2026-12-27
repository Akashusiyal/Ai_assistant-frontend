import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    <>
      <header
        className={`sticky top-0 z-50 h-[68px] border-b transition-colors duration-200 sm:h-[72px] ${
          scrolled
            ? "border-border bg-ivory shadow-[0_6px_22px_rgba(16,36,33,0.07)]"
            : "border-border/70 bg-linen"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-5">
          <a
            href="#hero"
            className="flex shrink-0 items-center gap-2 font-display text-lg font-bold tracking-tight text-cypress sm:gap-2.5 sm:text-xl"
          >
            <span className="h-7 w-7 text-cypress sm:h-8 sm:w-8" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <rect x="2" y="2" width="24" height="24" rx="7" fill="#2563EB" />
              <path
                d="M8.5 18.5C8.5 13 13 9.5 19.5 9.5C19.5 15 15 18.5 8.5 18.5Z"
                fill="#FFFFFF"
              />
              <circle cx="17.5" cy="11.5" r="2.2" fill="#93C5FD" />
            </svg>
            </span>
            <span>
              Study<span className="text-terracotta">Sphere</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-border bg-card/85 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                    isActive ? "text-ivory" : "text-muted-foreground hover:text-cypress"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 -z-10 rounded-full bg-cypress"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Tooltip delayDuration={150}>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onOpenCommand}
                  className="hidden gap-2 rounded-full px-3.5 text-muted-foreground sm:inline-flex"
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
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium sm:gap-2 sm:px-3 ${
                    isOnline
                      ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                      : isOffline
                        ? "border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48]"
                        : "border-border bg-white text-muted-foreground"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOnline
                        ? "status-pulse bg-[#059669]"
                        : isOffline
                          ? "bg-[#E11D48]"
                          : "bg-[#D97706]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-cypress lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-cypress/40 backdrop-blur-[2px] lg:hidden"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-3 right-3 top-[76px] z-50 grid grid-cols-2 gap-1.5 rounded-3xl border border-border bg-card p-3 shadow-2xl lg:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-center text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-cypress text-ivory"
                        : "bg-background/60 text-cypress hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/70 px-4 py-2.5 text-sm font-semibold text-cypress"
              >
                <Command className="h-4 w-4 text-terracotta" />
                Quick Jump Menu
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
