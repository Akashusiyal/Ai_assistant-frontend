import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { apiRequest, DISPLAY_API_URL } from "@/api";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import KineticBands from "@/components/KineticBands";
import ScrollRail from "@/components/ScrollRail";
import CommandPalette from "@/components/CommandPalette";
import OverviewSection from "@/components/OverviewSection";
import DocumentsSection from "@/components/DocumentsSection";
import ChatSection from "@/components/ChatSection";
import SummarySection from "@/components/SummarySection";
import QuizSection from "@/components/QuizSection";
import FlashcardsSection from "@/components/FlashcardsSection";
import PlannerSection from "@/components/PlannerSection";
import ProgressSection from "@/components/ProgressSection";
import ConfettiCanvas from "@/components/ConfettiCanvas";

export default function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [apiState, setApiState] = useState("connecting");
  const [activeSection, setActiveSection] = useState("overview");
  const [commandOpen, setCommandOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const [overview, setOverview] = useState(null);
  const [documentData, setDocumentData] = useState({ loaded: false });
  const [uploading, setUploading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [flashcards, setFlashcards] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [progress, setProgress] = useState({ scores: [] });

  const refreshOverview = useCallback(async () => {
    const data = await apiRequest("/api/overview");
    setOverview(data);
  }, []);

  const loadProgress = useCallback(async () => {
    const data = await apiRequest("/api/progress");
    setProgress(data);
  }, []);

  const loadTasks = useCallback(async () => {
    const data = await apiRequest("/api/tasks");
    setTasks(data.tasks || []);
  }, []);

  const resetDocBoundState = useCallback(() => {
    setChatHistory([]);
    setSummaryData(null);
    setActiveQuiz(null);
    setQuizResult(null);
    setFlashcards([]);
  }, []);

  // Scroll-spy & back-to-top visibility
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id !== "hero") {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => setShowTopBtn(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Bootstrap initial data from Python backend
  useEffect(() => {
    let mounted = true;
    async function boot() {
      try {
        await apiRequest("/api/health");
        if (!mounted) return;
        setApiState("online");

        const [ov, doc, chat, sum, cards, tsk, prog] = await Promise.all([
          apiRequest("/api/overview"),
          apiRequest("/api/document"),
          apiRequest("/api/chat/history"),
          apiRequest("/api/summary"),
          apiRequest("/api/flashcards"),
          apiRequest("/api/tasks"),
          apiRequest("/api/progress"),
        ]);
        if (!mounted) return;
        setOverview(ov);
        setDocumentData(doc);
        setChatHistory(chat.history || []);
        setSummaryData(sum?.summary ? sum : null);
        setFlashcards(cards.cards || []);
        setTasks(tsk.tasks || []);
        setProgress(prog);
      } catch {
        if (!mounted) return;
        setApiState("offline");
        toast.error(
          `Cannot reach backend at ${DISPLAY_API_URL}. Run "py backend/backend_api.py" and refresh.`
        );
      }
    }
    boot();
    return () => {
      mounted = false;
    };
  }, []);

  // Document handlers
  const handleUploadFile = async (file) => {
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Please select a valid PDF file.");
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const doc = await apiRequest("/api/document/upload", {
        method: "POST",
        body: formData,
      });
      setDocumentData(doc);
      resetDocBoundState();
      await refreshOverview();
      toast.success(doc.message || "PDF uploaded and indexed!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleLoadSample = async () => {
    try {
      const doc = await apiRequest("/api/document/sample", { method: "POST" });
      setDocumentData(doc);
      resetDocBoundState();
      await refreshOverview();
      toast.success("Sample NLP study guide loaded — explore every tool!");
      document.querySelector("#documents")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRemoveDoc = async () => {
    try {
      await apiRequest("/api/document", { method: "DELETE" });
      setDocumentData({ loaded: false });
      resetDocBoundState();
      await refreshOverview();
      toast.info("Current document removed.");
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Chat handlers
  const handleAsk = async (question) => {
    try {
      const data = await apiRequest("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      setChatHistory(data.history || []);
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  };

  const handleClearChat = async () => {
    try {
      await apiRequest("/api/chat/history", { method: "DELETE" });
      setChatHistory([]);
      toast.info("Chat history cleared.");
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Summary handlers
  const handleGenerateSummary = async (sentences) => {
    try {
      const data = await apiRequest("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentences }),
      });
      setSummaryData(data);
      toast.success("Revision summary ready!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDownloadSummary = () => {
    if (!summaryData?.summary) return;
    const blob = new Blob([summaryData.summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "StudySphere_Summary.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Summary downloaded as StudySphere_Summary.txt");
  };

  // Quiz handlers
  const handleGenerateQuiz = async (count) => {
    try {
      const quiz = await apiRequest("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count }),
      });
      setQuizResult(null);
      setActiveQuiz(quiz);
      toast.success(`${quiz.total}-question quiz generated!`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmitQuiz = async (answers) => {
    if (answers.some((a) => !a)) {
      toast.info("Please answer every question before submitting.");
      return;
    }
    try {
      const result = await apiRequest("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      setQuizResult(result);
      setActiveQuiz(null);
      await Promise.all([refreshOverview(), loadProgress()]);
      toast.success(`Scored ${result.score}/${result.total} (${result.percentage}%) — saved!`);
      if (result.percentage >= 70) {
        setConfettiKey((k) => k + 1);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Flashcards handler
  const handleGenerateFlashcards = async () => {
    try {
      const data = await apiRequest("/api/flashcards/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count: 16 }),
      });
      setFlashcards(data.cards || []);
      toast.success(`Created ${data.total} flashcards!`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  // Planner handlers
  const handleAddTask = async (task, due_date) => {
    try {
      await apiRequest("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, due_date }),
      });
      await Promise.all([loadTasks(), refreshOverview()]);
      toast.success("Study task added!");
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  };

  const handleToggleTask = async (id, completed) => {
    try {
      await apiRequest(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      });
      await Promise.all([loadTasks(), refreshOverview()]);
      toast.info(completed ? "Task completed!" : "Task reopened.");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await apiRequest(`/api/tasks/${id}`, { method: "DELETE" });
      await Promise.all([loadTasks(), refreshOverview()]);
      toast.info("Task deleted.");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <TooltipProvider>
      {/* Top Scroll Progress Rail */}
      <div className="fixed inset-x-0 top-0 z-[120] h-[3px] bg-slate-200/80" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-[#2563EB]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      <ConfettiCanvas burstKey={confettiKey} />

      <div className="ambient-layer" aria-hidden="true">
        <div className="ambient-orb orb-terracotta" />
        <div className="ambient-orb orb-verdigris" />
        <div className="ambient-orb orb-saffron" />
      </div>

      <Navbar
        activeSection={activeSection}
        apiState={apiState}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <ScrollRail activeSection={activeSection} />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onLoadSample={handleLoadSample}
      />

      <main>
        <HeroSection
          overview={overview}
          onLoadSample={handleLoadSample}
          onOpenCommand={() => setCommandOpen(true)}
        />
        <KineticBands />
        <OverviewSection overview={overview} />
        <DocumentsSection
          documentData={documentData}
          uploading={uploading}
          onUploadFile={handleUploadFile}
          onLoadSample={handleLoadSample}
          onRemoveDoc={handleRemoveDoc}
        />
        <ChatSection
          history={chatHistory}
          onAsk={handleAsk}
          onClear={handleClearChat}
        />
        <SummarySection
          summaryData={summaryData}
          onGenerate={handleGenerateSummary}
          onDownload={handleDownloadSummary}
        />
        <QuizSection
          activeQuiz={activeQuiz}
          quizResult={quizResult}
          onGenerate={handleGenerateQuiz}
          onSubmit={handleSubmitQuiz}
        />
        <FlashcardsSection
          cards={flashcards}
          onGenerate={handleGenerateFlashcards}
        />
        <PlannerSection
          tasks={tasks}
          onAdd={handleAddTask}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />
        <ProgressSection progress={progress} />
      </main>

      <footer className="relative z-10 bg-cypress px-4 py-10 text-linen/80 sm:px-5 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-2xl font-bold text-ivory">
                Study<span className="text-terracotta">Sphere</span>
              </div>
              <p className="mt-1 max-w-lg text-sm text-linen/75">
                React + shadcn/ui + Framer Motion in{" "}
                <code className="rounded bg-ivory/10 px-1.5 py-0.5 font-mono text-xs text-saffron">
                  frontend/
                </code>{" "}
                and Starlette + Scikit-learn + SQLite in{" "}
                <code className="rounded bg-ivory/10 px-1.5 py-0.5 font-mono text-xs text-saffron">
                  backend/
                </code>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <a href="#hero" className="text-saffron hover:underline">
                Back to top ↑
              </a>
              <Separator orientation="vertical" className="h-4 bg-ivory/20" />
              <span className="break-all">API: {DISPLAY_API_URL}</span>
            </div>
          </div>

          <Separator className="my-6 bg-ivory/15" />

          <div className="flex flex-col items-center justify-between gap-2 text-center text-sm sm:flex-row sm:text-left">
            <p className="font-medium text-white">
              Made by{" "}
              <span className="font-display font-bold text-[#60A5FA]">
                Akash Usiyal
              </span>
            </p>
            <p className="font-mono text-xs text-linen/60">
              © {new Date().getFullYear()} StudySphere
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="fixed bottom-4 left-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A] text-white shadow-xl hover:bg-[#2563EB] sm:bottom-6 sm:left-6 sm:h-11 sm:w-11"
          >
            <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <Toaster />
    </TooltipProvider>
    </MotionConfig>
  );
}
