import { useEffect, useRef, useState } from 'react'

const paths = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  file: 'M13 3H5v18h14V9zM13 3v6h6M8 13h8m-8 4h6',
  chat: 'M21 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4ZM9 11h6',
  notes: 'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
  quiz: 'M8 5H5v16h14V5h-3M8 3h8v4H8zM8 13l2 2 5-5',
  cards: 'M7 4h13v14H7zM4 7v14h13M10 9h7m-7 4h5',
  calendar: 'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18m-14 5h2m4 0h2',
  chart: 'M4 3v17h17M8 15l4-5 4 2 5-6',
  search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  upload: 'M12 15V3m-4 4 4-4 4 4M4 15v5h16v-5',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  check: 'm5 12 4 4L19 6',
  plus: 'M12 4v16M4 12h16',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  spark: 'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z',
}
function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const nav = [
  { id: 'overview', title: 'Overview', icon: 'grid' },
  { id: 'documents', title: 'Documents', icon: 'file' },
  { id: 'chat', title: 'Study Chat', icon: 'chat' },
  { id: 'summary', title: 'Summaries', icon: 'notes' },
  { id: 'quiz', title: 'Quizzes', icon: 'quiz' },
  { id: 'flashcards', title: 'Flashcards', icon: 'cards' },
  { id: 'planner', title: 'Study Planner', icon: 'calendar' },
  { id: 'progress', title: 'Progress', icon: 'chart' },
]
const fmtDate = (date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
const relativeDate = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const sample = { loaded: true, filename: 'Intro to Cognitive Psychology.pdf', pages: 12 }
const material = [
  { term: 'Working memory', definition: 'A limited-capacity system that temporarily holds and manipulates information during a task.' },
  { term: 'Retrieval practice', definition: 'Actively recalling information strengthens later recall more than simply rereading it.' },
  { term: 'Spaced practice', definition: 'Breaking study into sessions over time improves long-term retention.' },
  { term: 'Selective attention', definition: 'Focusing on relevant information while filtering out competing stimuli.' },
]
const initialTasks = [
  { id: 1, task: 'Review psychology lecture notes', due_date: relativeDate(0), completed: false },
  { id: 2, task: 'Practice recall with flashcards', due_date: relativeDate(1), completed: false },
  { id: 3, task: 'Outline the reading assignment', due_date: relativeDate(3), completed: true },
]
const initialScores = [{ percentage: 60 }, { percentage: 80 }]
const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-65'
const primary = `${button} bg-[#56314f] text-white hover:bg-[#703f66]`
const secondary = `${button} border border-line bg-paper text-pine hover:bg-mint`
const field = 'min-h-11 w-full min-w-0 rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted'
const surface = 'rounded-[22px] border border-line bg-paper'
const eyebrow = 'text-xs font-bold uppercase tracking-[.16em]'
const heading = 'font-display font-bold leading-[1.08] tracking-[-.045em]'
const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
async function api(path, method = 'GET', data, signal) {
  const multipart = data instanceof FormData
  const response = await fetch(`${apiBase}${path}`, {
    method, signal, headers: data === undefined || multipart ? undefined : { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : multipart ? data : JSON.stringify(data),
  })
  const json = response.status !== 204 ? await response.json() : null
  if (!response.ok) throw new Error(json?.detail || json?.message || 'The study server could not complete this request.')
  return json
}

function HeroArtwork() {
  return <svg aria-hidden="true" viewBox="0 0 360 320" className="h-full w-full">
    <defs><pattern id="sphere-paper" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#351d36" opacity=".21" /></pattern></defs>
    <circle cx="180" cy="160" r="111" fill="#ffc3a9" />
    <circle cx="180" cy="160" r="111" fill="url(#sphere-paper)" />
    <g className="origin-center motion-safe:animate-orbit" fill="none" stroke="#f8c8dc" strokeWidth="1">
      <circle cx="180" cy="160" r="138" strokeDasharray="2 5" />
      <ellipse cx="180" cy="160" rx="156" ry="67" transform="rotate(-37 180 160)" />
      <circle cx="292" cy="80" r="6" fill="#deef85" stroke="none" />
      <circle cx="54" cy="216" r="4" fill="#ffb899" stroke="none" />
    </g>
    <g className="motion-safe:animate-drift" stroke="#351d36" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M70 104Q127 82 180 119q53-37 110-15v112q-59-17-110 19-51-36-110-19Z" fill="#f58c82" />
      <path d="M79 94q55-18 101 21 46-39 101-21v110q-58-13-101 23-43-36-101-23Z" fill="#fff3d9" />
      <path d="M180 115v112m-84-104q34-4 65 13m-65 8q34-4 65 13m-65 8q27-3 49 8m57-38q28-17 60-13m-60 36q28-17 60-13m-60 36q23-14 44-15" fill="none" strokeLinecap="round" />
      <path d="M227 92v62l12-11 12 5V85" fill="#deef85" />
    </g>
    <path d="M298 135q0 17-17 17 17 0 17 17 0-17 17-17-17 0-17-17ZM76 54q0 13-13 13 13 0 13 13 0-13 13-13-13 0-13-13Z" fill="#deef85" />
    <path d="M103 251h18m-9-9v18m147-196h14m-7-7v14" stroke="#fff3d9" strokeLinecap="round" />
  </svg>
}

/* ── Animated ambient background ── */
function Ambient() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#fff6ef] via-[#fdeee6] to-[#f3ecff]">
    {/* Slow-moving color blobs */}
    <div className="absolute -right-32 -top-48 size-[38rem] rounded-full bg-[#ffad94]/35 blur-3xl motion-safe:animate-aurora" />
    <div className="absolute -bottom-56 left-[15%] size-[36rem] rounded-full bg-[#cde173]/35 blur-3xl motion-safe:animate-aurora motion-safe:[animation-delay:-7s]" />
    <div className="absolute left-1/2 top-1/3 size-[28rem] -translate-x-1/2 rounded-full bg-[#c9b6ff]/30 blur-3xl motion-safe:animate-aurora motion-safe:[animation-delay:-3.5s]" />
    <div className="absolute right-1/4 top-1/2 size-[22rem] rounded-full bg-[#ff9ec4]/25 blur-3xl motion-safe:animate-float-slow" />

    {/* Floating sparkle dots */}
    <span className="absolute left-[12%] top-[22%] size-2 rounded-full bg-[#deef85] opacity-70 motion-safe:animate-twinkle" />
    <span className="absolute left-[78%] top-[18%] size-1.5 rounded-full bg-[#ffc3a9] opacity-80 motion-safe:animate-twinkle motion-safe:[animation-delay:-1.5s]" />
    <span className="absolute left-[64%] top-[72%] size-2 rounded-full bg-[#b8a4ff] opacity-60 motion-safe:animate-twinkle motion-safe:[animation-delay:-2.8s]" />
    <span className="absolute left-[28%] top-[82%] size-1.5 rounded-full bg-[#ff9ec4] opacity-70 motion-safe:animate-twinkle motion-safe:[animation-delay:-0.7s]" />

    {/* Subtle animated dot grid */}
    <div className="absolute inset-0 bg-[radial-gradient(#7b466326_1px,transparent_1px)] bg-[size:20px_20px] motion-safe:animate-grid-pan" />

    {/* Soft vignette so content stays crisp */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#fff6efb0_100%)]" />
  </div>
}

function Startup() {
  return <div className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-[#351d36] px-6 text-[#fff3e5]">
    <Ambient />
    <div role="status" className="relative w-full max-w-xs text-center">
      <div aria-hidden="true" className="relative mx-auto mb-6 grid size-24 place-items-center">
        <div className="absolute inset-0 rounded-full border border-dashed border-[#ffc3a9] motion-safe:animate-orbit" />
        <div className="grid size-16 place-items-center rounded-2xl bg-[#deef85] text-[#351d36]"><Icon name="spark" size={30} /></div>
      </div>
      <p className={`${heading} text-4xl`}>StudySphere<span className="text-[#deef85]">.</span></p>
      <p className="mt-3 text-sm text-[#f3d8e5]">Connecting to your study workspace…</p>
      <div aria-hidden="true" className="mx-auto mt-6 h-1 w-44 overflow-hidden rounded-full bg-[#694960]"><div className="h-full w-1/3 rounded-full bg-[#deef85] motion-safe:animate-loading-scan" /></div>
    </div>
  </div>
}

function FocusTimer({ minutes, remaining, running, setMinutes, onToggle, onReset }) {
  const display = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
  const elapsed = Math.min(100, Math.max(0, 100 - remaining * 100 / (minutes * 60)))
  return <section aria-labelledby="focus-title" className="relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#e7b2a1] bg-[#ffc9b5] p-5 sm:p-6">
    <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 size-48 rounded-full border border-[#ae655680] ring-12 ring-[#fff3e540] motion-safe:animate-float-slow" />
    <div className="relative flex items-center justify-between gap-2"><span className={`${eyebrow} text-[#693d43]`}>Focus room</span><span className="grid size-10 place-items-center rounded-xl bg-[#fff1e8] text-pine"><Icon name="clock" size={19} /></span></div>
    <h2 id="focus-title" className={`${heading} relative mt-3 text-2xl text-[#351d36]`}>One thing at a time.</h2>
    <p aria-label={`${Math.floor(remaining / 60)} minutes and ${remaining % 60} seconds remaining`} className="relative mt-2 font-display text-[clamp(3rem,5vw,4.75rem)] font-bold leading-none tracking-[-.07em] tabular-nums text-[#351d36]">{display}</p>
    <div aria-hidden="true" className="relative my-4 h-1.5 overflow-hidden rounded-full bg-[#b06b63]"><div className="h-full rounded-full bg-[#351d36] transition-[width]" style={{ width: `${elapsed}%` }} /></div>
    <div role="group" aria-label="Focus duration" className="relative grid grid-cols-3 gap-1.5">{[15, 25, 45].map(value => <button key={value} type="button" aria-pressed={minutes === value} disabled={running} onClick={() => setMinutes(value)} className={`min-h-11 cursor-pointer rounded-lg px-1 text-sm font-bold disabled:cursor-not-allowed ${minutes === value ? 'bg-[#351d36] text-white' : 'border border-[#b57064] bg-[#fff1e8] text-pine hover:bg-white'}`}>{value} min</button>)}</div>
    <div className="relative mt-auto flex flex-wrap gap-2 pt-4"><button className={`${primary} flex-1`} onClick={onToggle}>{running ? 'Pause' : remaining === minutes * 60 || remaining === 0 ? 'Start focus' : 'Resume'}</button><button className={`${button} border border-[#b57064] bg-[#fff1e8] text-pine hover:bg-white`} onClick={onReset}>Reset</button></div>
  </section>
}

const tools = [
  { id: 'documents', icon: 'file', label: 'Documents', description: 'Bring your lecture notes, readings, and slide decks into one place.', action: 'Manage documents', tone: 'bg-mint' },
  { id: 'chat', icon: 'chat', label: 'Study Chat', description: 'Untangle tricky concepts by asking questions about your notes.', action: 'Open study chat', tone: 'bg-lilac' },
  { id: 'summary', icon: 'notes', label: 'Summaries', description: 'Turn long readings into key takeaways you can actually revise.', action: 'Open summaries', tone: 'bg-peach' },
  { id: 'quiz', icon: 'quiz', label: 'Quizzes', description: 'Find out what you know and what needs another pass.', action: 'Take a quiz', tone: 'bg-peach' },
  { id: 'flashcards', icon: 'cards', label: 'Flashcards', description: 'Build confidence with quick, low-pressure recall practice.', action: 'Review flashcards', tone: 'bg-mint' },
  { id: 'planner', icon: 'calendar', label: 'Study Planner', description: 'Break big deadlines down into a plan you can stick to.', action: 'Open planner', tone: 'bg-lilac' },
]

function Modal({ title, children, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-line bg-paper p-5 text-ink shadow-2xl backdrop:bg-pine/55">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className={`${heading} text-2xl text-ink`}>{title}</h2><button className={secondary} aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></div>
    {children}
  </dialog>
}

export default function App() {
  const [view, setView] = useState(() => nav.find(item => `#${item.id}` === window.location.hash)?.id || 'overview')
  const [mode, setMode] = useState('checking')
  const [modal, setModal] = useState(null)
  const [filter, setFilter] = useState('')
  const [doc, setDoc] = useState(sample)
  const [tasks, setTasks] = useState(initialTasks)
  const [scores, setScores] = useState(initialScores)
  const [chat, setChat] = useState([])
  const [summary, setSummary] = useState('')
  const [cards, setCards] = useState([])
  const [quiz, setQuiz] = useState(null)
  const [result, setResult] = useState(null)
  const [answers, setAnswers] = useState({})
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [question, setQuestion] = useState('')
  const [task, setTask] = useState('')
  const [due, setDue] = useState('')
  const [amount, setAmount] = useState(3)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [focusRemaining, setFocusRemaining] = useState(25 * 60)
  const [focusEnd, setFocusEnd] = useState(null)
  const main = useRef(null)
  const rail = useRef(null)
  const upload = useRef(null)
  const pendingViewFocus = useRef(false)

  useEffect(() => {
    const controller = new AbortController()
    let disposed = false
    const timeout = window.setTimeout(() => controller.abort(), 3500)
    const get = (path) => api(path, 'GET', undefined, controller.signal)
    async function boot() {
      try {
        await get('/api/health')
        const [overview, document, history, recap, deck, plan, progress] = await Promise.all([
          get('/api/overview'), get('/api/document'), get('/api/chat/history'), get('/api/summary'),
          get('/api/flashcards'), get('/api/tasks'), get('/api/progress'),
        ])
        if (disposed) return
        void overview
        setDoc(document || { loaded: false }); setChat(history?.history || []); setSummary(recap?.summary || '')
        setCards(deck?.cards || []); setTasks(plan?.tasks || []); setScores(progress?.scores || [])
        setMode('online')
      } catch { if (!disposed) setMode('demo') } finally { window.clearTimeout(timeout) }
    }
    void boot()
    return () => { disposed = true; controller.abort(); window.clearTimeout(timeout) }
  }, [])

  useEffect(() => {
    const onHash = () => {
      setView(nav.find(item => `#${item.id}` === window.location.hash)?.id || 'overview')
      window.scrollTo(0, 0)
    }
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setFilter(''); setModal(current => current === 'search' ? null : 'search')
      }
    }
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      if (rail.current) rail.current.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`
    }
    window.addEventListener('hashchange', onHash); window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!pendingViewFocus.current) return
    pendingViewFocus.current = false
    main.current?.focus({ preventScroll: true })
  }, [view, modal])

  useEffect(() => {
    if (!focusEnd) return
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((focusEnd - Date.now()) / 1000))
      setFocusRemaining(remaining)
      if (!remaining) {
        setFocusEnd(null)
        setNotice('Focus session complete. Take a short break.')
      }
    }
    const interval = window.setInterval(tick, 250)
    return () => window.clearInterval(interval)
  }, [focusEnd])

  useEffect(() => {
    if (mode === 'checking' || motionPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return
    const animations = []
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const delay = Number(entry.target.dataset.reveal) || 0
        animations.push(entry.target.animate(
          [{ opacity: .55, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
          { duration: 480, delay, easing: 'cubic-bezier(.2,.75,.3,1)' },
        ))
        observer.unobserve(entry.target)
      })
    }, { threshold: .12 })
    main.current?.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()) }
  }, [mode, view, motionPaused])

  function chooseFocusMinutes(minutes) {
    setFocusEnd(null); setFocusMinutes(minutes); setFocusRemaining(minutes * 60)
  }
  function toggleFocus() {
    if (focusEnd) {
      setFocusRemaining(Math.max(0, Math.ceil((focusEnd - Date.now()) / 1000)))
      setFocusEnd(null)
    } else {
      const remaining = focusRemaining || focusMinutes * 60
      setFocusRemaining(remaining); setFocusEnd(Date.now() + remaining * 1000)
    }
  }
  function moveSpotlight(event) {
    if (motionPaused || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const hero = event.currentTarget
    const bounds = hero.getBoundingClientRect()
    hero.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    hero.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }

  function go(next) {
    if (modal || next !== view) pendingViewFocus.current = true
    if (window.location.hash !== `#${next}`) window.history.pushState(null, '', `#${next}`)
    setView(next); setModal(null); window.scrollTo({ top: 0, behavior: 'instant' })
    if (rail.current) rail.current.style.transform = 'scaleX(0)'
  }
  const online = mode === 'online'
  const completed = tasks.filter(item => item.completed).length
  const average = scores.length ? Math.round(scores.reduce((total, score) => total + Number(score.percentage), 0) / scores.length) : 0
  const fileName = doc.filename || doc.name || 'Current document'
  const active = nav.find(item => item.id === view)
  const demoContent = doc.filename === sample.filename
  const canStudy = doc.loaded && (online || demoContent)

  async function perform(action, message) {
    if (mode === 'checking' || busy) return
    setBusy(true); setNotice('')
    try { await action(); if (message) setNotice(message) }
    catch (error) { setNotice(error instanceof Error ? error.message : 'Something went wrong. Try again.') }
    finally { setBusy(false) }
  }
  function resetDocument(next) {
    setDoc(next); setChat([]); setSummary(''); setQuiz(null); setResult(null); setCards([]); setCardIndex(0); setFlipped(false)
  }
  async function loadSample() {
    await perform(async () => {
      resetDocument(online ? await api('/api/document/sample', 'POST') : sample)
      if (online) await api('/api/overview')
      go('documents')
    }, 'Sample guide loaded.')
  }
  async function uploadFile(file) {
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.pdf')) { setNotice('Choose a PDF file.'); return }
    await perform(async () => {
      const data = new FormData(); data.append('file', file)
      resetDocument(online ? await api('/api/document/upload', 'POST', data) : { loaded: true, filename: file.name })
      if (online) await api('/api/overview')
      go('documents')
    }, online ? 'PDF uploaded.' : 'File selected for this session. The demo cannot read or upload its contents.')
  }
  async function syncTasks() {
    const [plan] = await Promise.all([api('/api/tasks'), api('/api/overview')])
    setTasks(plan.tasks || [])
  }
  function addTask(event) {
    event.preventDefault()
    if (!task.trim() || !due) return
    void perform(async () => {
      const data = { task: task.trim(), due_date: due }
      if (online) { await api('/api/tasks', 'POST', data); await syncTasks() }
      else setTasks(current => [...current, { ...data, id: Date.now(), completed: false }])
      setTask(''); setDue('')
    }, 'Study task added.')
  }
  function changeTask(item, remove = false) {
    void perform(async () => {
      if (online) { await api(`/api/tasks/${item.id}`, remove ? 'DELETE' : 'PATCH', remove ? undefined : { completed: !item.completed }); await syncTasks() }
      else setTasks(current => remove ? current.filter(task => task.id !== item.id) : current.map(task => task.id === item.id ? { ...task, completed: !task.completed } : task))
    }, remove ? 'Task removed.' : item.completed ? 'Task reopened.' : 'Task completed.')
  }
  function ask(event) {
    event.preventDefault()
    if (!question.trim() || !canStudy) return
    void perform(async () => {
      const text = question.trim()
      if (online) setChat((await api('/api/chat', 'POST', { question: text })).history || [])
      else {
        const match = material.find(item => text.toLowerCase().includes(item.term.toLowerCase()))
        setChat(current => [...current, { question: text, answer: match ? match.definition : 'This demo can explain working memory, retrieval practice, spaced practice, or selective attention. Try asking about one of those topics.' }])
      }
      setQuestion('')
    })
  }
  function generateQuiz() {
    void perform(async () => {
      const localQuestions = material.slice(0, amount).map((item, index) => ({
        question: `Which description best matches ${item.term.toLowerCase()}?`,
        options: Array.from({ length: material.length }, (_, offset) => material[(index * 2 + offset + 1) % material.length].definition),
        answer: item.definition,
      }))
      setQuiz(online ? await api('/api/quiz/generate', 'POST', { count: amount }) : { questions: localQuestions })
      setAnswers({}); setResult(null)
    })
  }
  function submitQuiz(event) {
    event.preventDefault()
    if (!quiz) return
    void perform(async () => {
      const ordered = quiz.questions.map((_, index) => answers[index])
      if (ordered.some(answer => !answer)) { setNotice('Answer every question before submitting.'); return }
      const total = quiz.questions.length
      const score = quiz.questions.filter((item, index) => item.answer === ordered[index]).length
      const next = online ? await api('/api/quiz/submit', 'POST', { answers: ordered }) : { score, total, percentage: Math.round(score * 100 / total) }
      setResult(next); setQuiz(null)
      if (online) { const [progress] = await Promise.all([api('/api/progress'), api('/api/overview')]); setScores(progress.scores || []) }
      else setScores(current => [...current, next])
    })
  }

  const disabled = busy || mode === 'checking'
  const studyDisabled = disabled || !canStudy
  const navButton = (item) => <button key={item.id} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined} className={`group flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition ${view === item.id ? 'bg-[#deef85] text-[#351d36] focus-visible:outline-[#deef85]' : 'text-[#f6e6ef] hover:bg-[#52314e]'}`}><Icon name={item.icon} size={18} /><span className="flex-1">{item.title}</span>{view === item.id && <Icon name="diagonal" size={14} />}</button>
  const taskList = (items) => <ul className="divide-y divide-line">{items.map(item => <li key={item.id} className="flex min-h-15 items-center gap-3 py-2">
    <button aria-label={`Mark ${item.task} ${item.completed ? 'incomplete' : 'complete'}`} aria-pressed={item.completed} disabled={disabled} onClick={() => changeTask(item)} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-mint"><span className={`grid size-5 place-items-center rounded-md border ${item.completed ? 'border-pine bg-pine text-white' : 'border-[#759383]'}`}>{item.completed && <Icon name="check" size={14} />}</span></button>
    <span className={`min-w-0 flex-1 break-words text-sm font-semibold ${item.completed ? 'text-muted line-through' : 'text-ink'}`}>{item.task}</span>
    <span className="text-right text-sm text-muted">{item.due_date === relativeDate(0) ? 'Today' : item.due_date === relativeDate(1) ? 'Tomorrow' : item.due_date ? new Date(`${item.due_date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'No due date'}</span>
    {view === 'planner' && <button disabled={disabled} onClick={() => changeTask(item, true)} aria-label={`Delete ${item.task}`} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-muted hover:bg-peach"><Icon name="close" size={16} /></button>}
  </li>)}</ul>
  if (mode === 'checking') return <Startup />

  return <div data-motion={motionPaused ? 'paused' : 'playing'} className="relative isolate min-h-screen bg-canvas text-ink lg:pl-[238px]">
    <Ambient />
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5"><div ref={rail} className="h-full origin-left scale-x-0 bg-[#a9516d] motion-reduce:hidden" /></div>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[238px] flex-col overflow-y-auto bg-[#351d36] px-4 py-6 lg:flex">
      <button onClick={() => go('overview')} className="flex min-h-11 cursor-pointer items-center gap-3 px-2 text-left text-white"><span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[#ffc9b5] text-pine"><Icon name="spark" size={22} /></span><span className="font-display text-[23px] font-bold tracking-[-.06em] text-white">StudySphere<span className="text-[#deef85]">.</span></span></button>
      <p className={`${eyebrow} mb-3 mt-10 px-3 text-[#e7bfd9]`}>Workspace</p>
      <nav aria-label="Workspace" className="space-y-1">{nav.slice(0, 6).map(navButton)}</nav>
      <p className={`${eyebrow} mb-3 mt-8 px-3 text-[#e7bfd9]`}>Your semester</p>
      <nav aria-label="Your semester" className="space-y-1">{nav.slice(6).map(navButton)}</nav>
      <div className="mt-auto pt-8"><div className="rounded-2xl border border-[#77546e] bg-[#4a2b46] p-3"><div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-peach text-pine"><Icon name="spark" size={17} /></span><div><p className="text-sm font-bold text-white">Student workspace</p><p className="text-sm text-[#f6e6ef]">{online ? 'Backend connected' : 'Demo session'}</p></div></div></div></div>
    </aside>

    <header className="sticky top-0 z-20 border-b border-line bg-canvas/80 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-9">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button aria-label="Open navigation" onClick={() => setModal('menu')} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-pine hover:bg-mint lg:hidden"><Icon name="menu" /></button>
          <span className="truncate font-display text-lg font-bold tracking-tight text-pine lg:hidden">StudySphere<span className="text-[#9b3d5d]">.</span></span>
          {/* FIX: explicit dark colors on breadcrumb so it never renders invisible */}
          <div className="hidden items-center gap-3 text-sm lg:flex">
            <span className="font-medium text-[#6b5566]">Workspace</span>
            <span className="text-[#b3a2ae]">/</span>
            <span className="font-bold text-[#351d36]">{active.title}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button aria-label="Search study tools" onClick={() => { setFilter(''); setModal('search') }} className={`${secondary} px-3 sm:px-3.5`}><Icon name="search" size={17} /><span className="hidden sm:inline">Quick search</span><kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-xs text-muted md:inline">⌘ K</kbd></button>
          <span className="hidden items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-bold text-pine min-[420px]:inline-flex"><span className={`size-2 rounded-full ${online ? 'bg-[#3f8059]' : 'bg-[#a36432]'}`} />{online ? 'Online' : 'Demo mode'}</span>
        </div>
      </div>
    </header>

    <main ref={main} tabIndex={-1} className="relative mx-auto max-w-[1440px] px-4 pb-10 pt-6 outline-none sm:px-8 sm:pt-8 lg:px-9">
      <input ref={upload} type="file" accept=".pdf,application/pdf" className="hidden" onChange={event => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; void uploadFile(file) }} />
      <div role="status" className={notice ? 'fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-xl bg-pine px-4 py-2 text-sm font-semibold text-white shadow-lg' : 'sr-only'}>
        {notice}{notice && <button aria-label="Dismiss notification" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-[#56314f]" onClick={() => setNotice('')}><Icon name="close" size={18} /></button>}
      </div>

      {view === 'overview' ? <div key="overview" className="motion-safe:animate-arrive">
        {/* FIX: explicit dark colors for "Study desk", "/ 01", and date */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-lg font-bold text-[#351d36]">
            Study desk <span className="ml-2 align-middle font-mono text-xs font-normal text-[#8a7484]">/ 01</span>
          </p>
          <p className="flex items-center gap-2 text-sm font-medium text-[#5f4a5b]">
            <Icon name="calendar" size={16} />{fmtDate(new Date())}
          </p>
        </div>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,2.25fr)_minmax(270px,1fr)]">
          <section aria-labelledby="hero-title" onPointerMove={moveSpotlight} className="relative isolate grid min-w-0 overflow-hidden rounded-[26px] bg-[#351d36] text-[#fff3e5] sm:min-h-[340px] sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_var(--spot-x,78%)_var(--spot-y,35%),#825069_0%,transparent_65%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(#f8c8dc22_1px,transparent_1px)] bg-[size:18px_18px]" />
            <div className="relative z-10 p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#deef85] px-3 py-1.5 text-xs font-bold uppercase tracking-[.12em] text-[#351d36]"><Icon name="spark" size={13} /> Campus edition</div>
              <h1 id="hero-title" className={`${heading} text-[clamp(2.6rem,4.6vw,4.9rem)] leading-[.94] text-[#fff3e5]`}>Make it<br /><span className="text-[#ffc4ad]">stick.</span></h1>
              <p className="mt-4 max-w-[360px] text-sm leading-6 text-[#f6dfe9] sm:text-base">Turn lecture notes into flashcards, quizzes, and a study plan you can actually keep.</p>
              <div className="mt-5 flex flex-wrap gap-2.5"><button disabled={disabled} className={`${button} bg-[#deef85] text-[#351d36] hover:bg-[#eef8ba]`} onClick={() => upload.current?.click()}><Icon name="upload" size={17} /> Upload a PDF</button><button disabled={disabled} className={`${button} border border-[#bd91ac] bg-[#52314e] text-white hover:bg-[#693d62]`} onClick={() => void loadSample()}>Try a sample <Icon name="arrow" size={16} /></button></div>
            </div>
            <div className="relative mx-auto -mt-4 h-52 w-full max-w-sm sm:mt-0 sm:h-full sm:max-w-none"><div className="absolute inset-0 sm:-inset-x-4"><HeroArtwork /></div></div>
          </section>
          <FocusTimer minutes={focusMinutes} remaining={focusRemaining} running={Boolean(focusEnd)} setMinutes={chooseFocusMinutes} onToggle={toggleFocus} onReset={() => chooseFocusMinutes(focusMinutes)} />
        </div>

        <section aria-labelledby="snapshot-title" className="mt-7">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1"><h2 id="snapshot-title" className={`${heading} text-2xl text-[#351d36]`}>Your snapshot</h2><button onClick={() => go('progress')} className={`${button} text-pine hover:bg-mint`}>View progress <Icon name="diagonal" size={16} /></button></div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              { icon: 'file', tone: 'bg-mint', label: 'Active documents', value: doc.loaded ? '1' : '0', detail: doc.loaded ? fileName : 'Ready for your first PDF', target: 'documents' },
              { icon: 'quiz', tone: 'bg-lilac', label: 'Quizzes completed', value: String(scores.length), detail: scores.length ? `${average}% average score` : 'Your results appear here', target: 'progress' },
              { icon: 'calendar', tone: 'bg-peach', label: 'Planner tasks', value: `${completed}/${tasks.length}`, detail: `${tasks.length - completed} still to do`, target: 'planner' },
            ].map((stat, index) => <button key={stat.label} data-reveal={index * 65} onClick={() => go(stat.target)} className={`${surface} group flex min-w-0 cursor-pointer items-start gap-3 p-4 text-left transition hover:-translate-y-0.5 hover:border-[#a8798a] sm:p-4 xl:p-5`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-pine ${stat.tone}`}><Icon name={stat.icon} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#6b5566]">{stat.label}</span><span className={`${heading} my-1 block text-[30px] text-[#351d36]`}>{stat.value}</span><span className="block truncate text-sm text-[#6b5566]" title={stat.detail}>{stat.detail}</span></span><Icon name="diagonal" size={16} />
            </button>)}
          </div>
        </section>

        <section aria-labelledby="tools-title" className="mt-8">
          <div className="mb-4 border-t border-line pt-5"><p className={`${eyebrow} mb-2 text-[#85405a]`}>Practice, plan, repeat</p><h2 id="tools-title" className={`${heading} text-[34px] text-[#351d36]`}>Study toolkit</h2><p className="mt-1 text-sm leading-6 text-[#6b5566]">Choose what you want to work on next.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {tools.map((tool, index) => <button key={tool.id} data-reveal={(index % 3) * 65} onClick={() => go(tool.id)} className={`${surface} group flex min-w-0 cursor-pointer flex-col items-start overflow-hidden p-2 text-left transition hover:-translate-y-1 hover:border-[#a8798a] hover:shadow-[0_10px_24px_#351d361a]`}>
              <span className={`relative mb-4 flex min-h-16 w-full items-center justify-between overflow-hidden rounded-2xl p-3 ${tool.tone}`}><span aria-hidden="true" className="absolute right-10 top-1/2 -translate-y-1/2 font-display text-7xl font-bold leading-none text-[#351d36]/10 transition-transform group-hover:scale-110">0{index + 1}</span><span className="grid size-10 place-items-center rounded-xl bg-paper text-pine"><Icon name={tool.icon} /></span><span className="relative grid size-8 place-items-center rounded-full bg-paper text-pine transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><Icon name="diagonal" size={16} /></span></span>
              <span className={`${heading} mx-3 text-[22px] text-[#351d36]`}>{tool.label}</span><span className="mx-3 mb-4 mt-1.5 flex-1 text-sm leading-6 text-[#6b5566]">{tool.description}</span><span className="mx-3 mb-2 inline-flex min-h-8 items-center gap-2 text-sm font-bold text-pine">{tool.action}<span className="transition-transform group-hover:translate-x-1"><Icon name="arrow" size={16} /></span></span>
            </button>)}
          </div>
        </section>
        <section aria-labelledby="up-next" data-reveal="0" className={`${surface} mt-7 p-4 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 id="up-next" className={`${heading} text-2xl text-[#351d36]`}>Up next</h2><button className={secondary} onClick={() => go('planner')}>View planner <Icon name="arrow" size={17} /></button></div>
          {tasks.some(item => !item.completed) ? taskList(tasks.filter(item => !item.completed).sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 3)) : <p className="mt-4 text-sm text-[#6b5566]">Nothing due. Add a study task in your planner.</p>}
        </section>
      </div> : <div key={view} className="motion-safe:animate-arrive">
        <div className="mb-6 rounded-[26px] border border-[#e7b2a1] bg-[#ffdcd1] p-6 sm:p-9">
          <span className="mb-3 grid size-11 place-items-center rounded-xl bg-paper text-pine"><Icon name={active.icon} /></span>
          <h1 className={`${heading} text-4xl text-pine sm:text-5xl`}>{active.title}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#5a3a52] sm:text-base">{tools.find(tool => tool.id === view)?.description || 'See how your practice adds up over time.'}</p>
        </div>
        <section aria-label={active.title} className={`${surface} p-4 sm:p-7`}>
          {['chat', 'summary', 'quiz', 'flashcards'].includes(view) && !canStudy && <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl bg-mint p-3 text-sm text-[#351d36]"><span>{doc.loaded ? 'This PDF can’t be processed in demo mode.' : 'Load a document to use this tool.'}</span><button disabled={disabled} className={primary} onClick={() => void loadSample()}>Load sample</button></div>}
          {view === 'documents' && <>
            <h2 className={`${heading} text-2xl text-[#351d36]`}>Current study material</h2>
            <div className="my-5 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-canvas p-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint text-pine"><Icon name="file" /></span><div className="min-w-0 flex-1"><p className="break-all font-bold text-[#351d36]">{doc.loaded ? fileName : 'No PDF selected'}</p><p className="mt-1 text-sm text-[#6b5566]">{doc.loaded && doc.pages ? `${doc.pages} pages` : doc.loaded ? online ? 'Ready to study' : 'File selected for this session' : 'Upload a PDF or start with a sample guide.'}</p></div>
              {doc.loaded && <button disabled={disabled} className={secondary} onClick={() => void perform(async () => { if (online) { await api('/api/document', 'DELETE'); await api('/api/overview') } resetDocument({ loaded: false }) }, 'Document removed.')}>Remove</button>}
            </div>
            <div className="flex flex-wrap gap-3"><button disabled={disabled} className={primary} onClick={() => upload.current?.click()}><Icon name="upload" size={17} /> Upload a PDF</button><button disabled={disabled} className={secondary} onClick={() => void loadSample()}>Load sample</button></div>
            {mode === 'demo' && <p className="mt-4 text-sm text-[#6b5566]">The demo uses sample material. Uploaded file contents aren’t read or stored.</p>}
          </>}
          {view === 'chat' && <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className={`${heading} text-2xl text-[#351d36]`}>Ask about your notes</h2><button disabled={disabled || !chat.length} className={secondary} onClick={() => void perform(async () => { if (online) await api('/api/chat/history', 'DELETE'); setChat([]) }, 'Chat cleared.')}>Clear chat</button></div>
            {!chat.length ? <p className="mb-4 text-sm text-[#6b5566]">{online ? 'Try asking for an explanation of a concept from your document.' : 'Try “What is working memory?” with the sample guide.'}</p> : <div aria-live="polite" className="mb-5 grid max-h-[48dvh] gap-3 overflow-y-auto">{chat.map((entry, index) => <div key={index} className="min-w-0 space-y-2 text-sm leading-6">{entry.question && <p className="break-words rounded-xl bg-mint p-3 text-[#351d36]"><strong>You:</strong> {entry.question}</p>}<p className="break-words rounded-xl bg-canvas p-3 text-[#351d36]"><strong>{entry.role === 'user' ? 'You' : 'Study notes'}:</strong> {entry.answer || entry.response || entry.content}</p></div>)}</div>}
            <form onSubmit={ask} className="flex flex-wrap gap-3"><input aria-label="Your question" className={`${field} flex-1 basis-52`} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask a question…" required /><button disabled={studyDisabled || !question.trim()} className={primary}>Send <Icon name="arrow" size={17} /></button></form>
          </>}
          {view === 'summary' && <>
            <h2 className={`${heading} mb-4 text-2xl text-[#351d36]`}>Make a revision summary</h2>
            <div className="flex flex-wrap items-end gap-3"><label className="text-sm font-semibold text-[#351d36]">Length<select className={`${field} mt-1`} value={amount} onChange={event => setAmount(Number(event.target.value))}><option value={2}>2 sentences</option><option value={3}>3 sentences</option><option value={4}>4 sentences</option></select></label><button disabled={studyDisabled} className={primary} onClick={() => void perform(async () => setSummary(online ? (await api('/api/summary', 'POST', { sentences: amount })).summary : material.slice(0, amount).map(item => item.definition).join(' ')), 'Summary ready.')}>Generate summary</button>
              {summary && <button className={secondary} onClick={() => { const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'StudySphere_Summary.txt'; a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000) }}>Download summary</button>}</div>
            {summary && <p className="mt-5 whitespace-pre-wrap break-words rounded-2xl bg-mint p-4 leading-7 text-[#351d36]">{summary}</p>}
          </>}
          {view === 'quiz' && <>
            <h2 className={`${heading} mb-4 text-2xl text-[#351d36]`}>Check your understanding</h2>
            <div className="flex flex-wrap items-end gap-3"><label className="text-sm font-semibold text-[#351d36]">Questions<select className={`${field} mt-1`} value={amount} onChange={event => setAmount(Number(event.target.value))}><option value={2}>2 questions</option><option value={3}>3 questions</option><option value={4}>4 questions</option></select></label><button disabled={studyDisabled} className={primary} onClick={generateQuiz}>Generate quiz</button></div>
            {quiz && <form className="mt-6 space-y-5" onSubmit={submitQuiz}>{quiz.questions.map((item, index) => <fieldset key={index} className="min-w-0 space-y-2"><legend className="mb-2 font-semibold text-[#351d36]">{index + 1}. {item.question}</legend>{item.options.map(option => <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line px-3 py-2 text-sm text-[#351d36] has-[:checked]:bg-mint" key={option}><input type="radio" required name={`question-${index}`} checked={answers[index] === option} onChange={() => setAnswers(current => ({ ...current, [index]: option }))} className="accent-pine" />{option}</label>)}</fieldset>)}<button disabled={disabled} className={primary}>Submit answers</button></form>}
            {result && <div className={`${result.percentage >= 70 ? 'bg-mint' : 'bg-peach'} mt-5 rounded-2xl p-4`}><p className={`${heading} text-3xl text-[#351d36]`}>{result.percentage}%</p><p className="mt-1 text-sm text-[#5a3a52]">Quiz complete. Your result is in Progress.</p></div>}
          </>}
          {view === 'flashcards' && <>
            <button disabled={studyDisabled} className={primary} onClick={() => void perform(async () => { setCards(online ? (await api('/api/flashcards/generate', 'POST', { count: 16 })).cards || [] : material); setCardIndex(0); setFlipped(false) }, 'Flashcards ready.')}>Generate flashcards</button>
            {cards.length > 0 && <div className="mt-5"><button aria-pressed={flipped} onClick={() => setFlipped(current => !current)} className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-lilac p-5 text-center transition active:scale-[.99]"><span className={`${eyebrow} text-[#5a3a52]`}>{flipped ? 'Answer' : 'Prompt'}</span><span className={`${heading} break-words text-xl text-[#351d36] sm:text-2xl`}>{flipped ? cards[cardIndex].back || cards[cardIndex].answer || cards[cardIndex].definition : cards[cardIndex].front || cards[cardIndex].question || cards[cardIndex].term}</span><span className="text-sm text-[#5a3a52]">Tap to flip</span></button>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><button className={secondary} disabled={cardIndex === 0} onClick={() => { setCardIndex(i => i - 1); setFlipped(false) }}>Previous</button><span className="text-sm text-[#5a3a52]">{cardIndex + 1} / {cards.length}</span><button className={secondary} disabled={cardIndex === cards.length - 1} onClick={() => { setCardIndex(i => i + 1); setFlipped(false) }}>Next</button></div>
            </div>}
          </>}
          {view === 'planner' && <>
            <h2 className={`${heading} text-2xl text-[#351d36]`}>Your study plan</h2><p className="mt-2 text-sm text-[#6b5566]">{completed} of {tasks.length} tasks complete</p>
            <form onSubmit={addTask} className="my-5 flex flex-wrap items-end gap-3"><label className="flex-1 basis-48 text-sm font-semibold text-[#351d36]">Task<input className={`${field} mt-1`} value={task} onChange={event => setTask(event.target.value)} placeholder="e.g. Review chapter four" required /></label><label className="min-w-0 text-sm font-semibold text-[#351d36]">Due date<input className={`${field} mt-1`} type="date" value={due} onChange={event => setDue(event.target.value)} required /></label><button disabled={disabled} className={primary}><Icon name="plus" size={17} /> Add task</button></form>
            {tasks.length ? taskList(tasks) : <p className="text-sm text-[#6b5566]">Your planner is clear. Add a task to get started.</p>}
          </>}
          {view === 'progress' && <>
            <h2 className={`${heading} text-2xl text-[#351d36]`}>Quiz performance</h2>
            <div className="my-5 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-mint p-4"><p className="text-sm text-[#5a3a52]">Quizzes completed</p><p className={`${heading} mt-1 text-3xl text-[#351d36]`}>{scores.length}</p></div><div className="rounded-2xl bg-lilac p-4"><p className="text-sm text-[#5a3a52]">Average score</p><p className={`${heading} mt-1 text-3xl text-[#351d36]`}>{scores.length ? `${average}%` : '—'}</p></div></div>
            {scores.length ? <ol className="space-y-3" aria-label="Recent quiz scores">{scores.slice(-8).map((score, index) => <li key={index} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-sm text-[#351d36]"><span>Quiz {Math.max(0, scores.length - 8) + index + 1}</span><div className="h-2 overflow-hidden rounded-full bg-lilac"><div className="h-full rounded-full bg-[#874962]" style={{ width: `${Math.max(0, Math.min(100, score.percentage))}%` }} /></div><span className="min-w-10 text-right font-bold">{score.percentage}%</span></li>)}</ol> : <p className="text-sm text-[#6b5566]">Take a quiz to start tracking your results.</p>}
          </>}
        </section>
      </div>}
      <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm text-[#6b5566]"><span className="font-bold text-pine">StudySphere · Made by Akash Usiyal</span><span>{online ? 'Connected to your study backend' : 'Demo mode · Changes aren’t saved after refresh'}</span><button aria-pressed={motionPaused} onClick={() => setMotionPaused(value => !value)} className={secondary}>{motionPaused ? 'Resume animations' : 'Pause animations'}</button></footer>
    </main>

    {modal === 'menu' && <Modal title="Workspace" onClose={() => setModal(null)}><nav aria-label="Mobile workspace" className="space-y-1">{nav.map(item => <button key={item.id} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined} className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-pine ${view === item.id ? 'bg-mint' : 'hover:bg-canvas'}`}><Icon name={item.icon} />{item.title}</button>)}</nav></Modal>}
    {modal === 'search' && <Modal title="Quick search" onClose={() => setModal(null)}><input autoFocus aria-label="Filter study tools" placeholder="Find a study tool…" className={`${field} mb-3`} value={filter} onChange={event => setFilter(event.target.value)} /><div className="space-y-1">{nav.filter(item => item.title.toLowerCase().includes(filter.trim().toLowerCase())).map(item => <button key={item.id} onClick={() => go(item.id)} className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-pine hover:bg-mint"><Icon name={item.icon} />{item.title}<span className="ml-auto"><Icon name="arrow" size={16} /></span></button>)}{!nav.some(item => item.title.toLowerCase().includes(filter.trim().toLowerCase())) && <p className="p-3 text-sm text-[#6b5566]">No matching study tools.</p>}</div></Modal>}
  </div>
}