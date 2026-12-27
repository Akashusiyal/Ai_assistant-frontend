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
const primary = `${button} bg-[#343477] text-white hover:bg-[#454598]`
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
  return <svg aria-hidden="true" viewBox="0 0 500 296" className="h-full w-full overflow-visible">
    <defs>
      <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#454598" opacity=".4" /></pattern>
      <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><line x1="0" y1="0" x2="0" y2="5" stroke="#25264f" strokeWidth="1" opacity=".5" /></pattern>
    </defs>
    <circle cx="273" cy="142" r="126" fill="url(#dots)" />
    <circle cx="273" cy="142" r="113" fill="none" stroke="#5555a0" strokeDasharray="2 6" opacity=".72" />
    <ellipse cx="267" cy="240" rx="142" ry="14" fill="#4d4b99" opacity=".18" />
    <g className="motion-safe:animate-drift" stroke="#25264f" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M123 144 233 190 377 146l22 25-25 16-138 48-117-57c-9-5-9-25 4-34Z" fill="#444887" />
      <path d="m129 157 106 48 153-46v14l-152 53-107-51c-7-4-7-13 0-18Z" fill="#f7f7ff" />
      <path d="m133 168 104 49 144-49m-239-1 95 44 132-45" fill="none" strokeWidth="1" opacity=".65" />
      <path d="m126 144 148-43 105 44-144 56Z" fill="#717bba" />
      <path d="m144 121 129-49 107 47-1 20-130 53-105-49c-8-4-8-17 0-22Z" fill="#6c81c5" />
      <path d="m150 128 101 48 126-52v13l-126 48-100-47c-5-3-5-8-1-10Z" fill="#f7f7ff" />
      <path d="m144 121 130-54 105 49-129 55Z" fill="#a6c7f4" />
      <path d="m165 120 108-45 86 41-109 46Z" fill="none" strokeWidth="1.2" />
      <path d="m205 120 52-22 44 20-51 23Z" fill="#dbe9fc" strokeWidth="1.1" />
      <path d="m216 121 37-16m-25 22 37-16m-25 22 36-16" fill="none" strokeWidth="1" />
      <path d="m288 173 19-8v29l-9-4-10 11Z" fill="#d5eb9c" strokeWidth="1.4" />
      <g transform="rotate(-17 320 90)">
        <path d="M309 43h16v83l-8 17-8-17Z" fill="#d5eb9c" />
        <path d="M309 54h16m-16 72h16m-12-67v62m8-62v62" fill="none" strokeWidth="1.2" />
        <path d="m313 136 4 7 4-7Z" fill="#25264f" />
        <path d="M309 43v-7q8-6 16 0v7Z" fill="#bcabf2" />
      </g>
    </g>
    <g fill="none" stroke="#343477" strokeWidth="1.6" strokeLinecap="round">
      <path d="M119 72q-1 20-19 20 18 1 19 19 1-18 18-19-17 0-18-20ZM391 61q0 12-12 12 12 0 12 12 0-12 12-12-12 0-12-12ZM424 146v16m-8-8h16M99 203v13m-6-6h13m285 10 8 7m-3-17 14 2M171 57l-8-8m18 2-2-12" />
      <circle cx="390" cy="193" r="4" fill="url(#hatch)" /><circle cx="151" cy="73" r="3" /><circle cx="416" cy="107" r="3" />
    </g>
    <g transform="rotate(-9 102 164)"><rect x="45" y="150" width="92" height="25" rx="3" fill="#e7f3c6" stroke="#343477" /><text x="91" y="166.5" textAnchor="middle" fill="#25264f" fontFamily="monospace" fontWeight="bold" fontSize="9" letterSpacing="1">STUDY CLUB</text></g>
  </svg>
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
    <div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className={`${heading} text-2xl`}>{title}</h2><button className={secondary} aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></div>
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
  const navButton = (item) => <button key={item.id} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined} className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition ${view === item.id ? 'bg-[#d9d7ff] text-[#25264f] focus-visible:outline-[#d9d7ff]' : 'text-[#ecedff] hover:bg-[#383967]'}`}><Icon name={item.icon} size={18} />{item.title}</button>
  const taskList = (items) => <ul className="divide-y divide-line">{items.map(item => <li key={item.id} className="flex min-h-15 items-center gap-3 py-2">
    <button aria-label={`Mark ${item.task} ${item.completed ? 'incomplete' : 'complete'}`} aria-pressed={item.completed} disabled={disabled} onClick={() => changeTask(item)} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-mint"><span className={`grid size-5 place-items-center rounded-md border ${item.completed ? 'border-pine bg-pine text-white' : 'border-[#759383]'}`}>{item.completed && <Icon name="check" size={14} />}</span></button>
    <span className={`min-w-0 flex-1 break-words text-sm font-semibold ${item.completed ? 'text-muted line-through' : ''}`}>{item.task}</span>
    <span className="text-right text-sm text-muted">{item.due_date === relativeDate(0) ? 'Today' : item.due_date === relativeDate(1) ? 'Tomorrow' : item.due_date ? new Date(`${item.due_date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'No due date'}</span>
    {view === 'planner' && <button disabled={disabled} onClick={() => changeTask(item, true)} aria-label={`Delete ${item.task}`} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-muted hover:bg-peach"><Icon name="close" size={16} /></button>}
  </li>)}</ul>
  return <div className="min-h-screen bg-canvas text-ink lg:pl-[238px]">
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5"><div ref={rail} className="h-full origin-left scale-x-0 bg-[#7064c3] motion-reduce:hidden" /></div>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[238px] flex-col overflow-y-auto bg-[#25264f] px-4 py-6 lg:flex">
      <button onClick={() => go('overview')} className="flex min-h-11 cursor-pointer items-center gap-3 px-2 text-left text-white"><span className="grid size-10 place-items-center rounded-[12px] bg-[#d9d7ff] text-pine"><Icon name="spark" size={22} /></span><span className="font-display text-[23px] font-bold tracking-[-.06em]">StudySphere<span className="text-[#d5eb9c]">.</span></span></button>
      <p className={`${eyebrow} mb-3 mt-11 px-3 text-[#bfc3e8]`}>Workspace</p>
      <nav aria-label="Workspace" className="space-y-1">{nav.slice(0, 6).map(navButton)}</nav>
      <p className={`${eyebrow} mb-3 mt-8 px-3 text-[#bfc3e8]`}>Your semester</p>
      <nav aria-label="Your semester" className="space-y-1">{nav.slice(6).map(navButton)}</nav>
      <div className="mt-auto pt-8"><div className="rounded-2xl border border-[#555685] bg-[#34355e] p-3"><div className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-peach text-pine"><Icon name="spark" size={17} /></span><div><p className="text-sm font-bold text-white">Student workspace</p><p className="text-sm text-[#d8dafa]">{online ? 'Backend connected' : mode === 'checking' ? 'Connecting…' : 'Demo session'}</p></div></div></div></div>
    </aside>

    <header className="sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-9">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button aria-label="Open navigation" onClick={() => setModal('menu')} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-pine hover:bg-mint lg:hidden"><Icon name="menu" /></button>
          <span className="truncate font-display text-lg font-bold tracking-tight text-pine lg:hidden">StudySphere<span className="text-[#5442a3]">.</span></span>
          <div className="hidden items-center gap-3 text-sm lg:flex"><span className="text-muted">Workspace</span><span className="text-muted">/</span><span className="font-bold">{active.title}</span></div>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button aria-label="Search study tools" onClick={() => { setFilter(''); setModal('search') }} className={`${secondary} px-3 sm:px-3.5`}><Icon name="search" size={17} /><span className="hidden sm:inline">Quick search</span><kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-xs text-muted md:inline">⌘ K</kbd></button>
          <span className="hidden items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-bold text-pine min-[420px]:inline-flex"><span className={`size-2 rounded-full ${online ? 'bg-[#3f8059]' : 'bg-[#a36432]'}`} />{online ? 'Online' : mode === 'checking' ? 'Connecting' : 'Demo mode'}</span>
        </div>
      </div>
    </header>

    <main ref={main} tabIndex={-1} className="mx-auto max-w-[1440px] px-4 pb-10 pt-6 outline-none sm:px-8 sm:pt-8 lg:px-9">
      <input ref={upload} type="file" accept=".pdf,application/pdf" className="hidden" onChange={event => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ''; void uploadFile(file) }} />
      <div role="status" className={notice ? 'fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-xl bg-pine px-4 py-2 text-sm font-semibold text-white shadow-lg' : 'sr-only'}>
        {notice}{notice && <button aria-label="Dismiss notification" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-[#393a70]" onClick={() => setNotice('')}><Icon name="close" size={18} /></button>}
      </div>

      {view === 'overview' ? <div key="overview" className="motion-safe:animate-arrive">
        <section aria-labelledby="hero-title" className="relative isolate grid overflow-hidden rounded-[26px] border border-[#c5c3ec] bg-[#e0e0fa] bg-linear-to-br from-[#eeebff] to-[#c9d9f8] md:min-h-[302px] md:grid-cols-[1.1fr_.9fr]">
          <div className="relative z-10 p-6 sm:p-9 lg:py-9">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b4c483] bg-[#e7f3c6] px-3 py-1.5 text-xs font-bold uppercase tracking-[.12em] text-pine"><Icon name="spark" size={13} /> The student workspace</div>
            <h1 id="hero-title" className={`${heading} text-[clamp(2.65rem,5.5vw,5.15rem)] leading-[.98] text-pine`}>Study smarter.<br /><span className="text-[#51489a]">Stress less.</span></h1>
            <p className="mt-4 max-w-[400px] text-sm leading-6 text-[#454865] sm:text-base">From lecture PDFs to last-minute revision, bring your whole study routine together in one calm space.</p>
            <div className="mt-5 flex flex-wrap gap-2.5"><button disabled={disabled} className={primary} onClick={() => upload.current?.click()}><Icon name="upload" size={17} /> Upload a PDF</button><button disabled={disabled} className={`${button} border border-[#a4a8cd] bg-[#f4f2ff] text-[#25264f] hover:bg-[#e6e4fb]`} onClick={() => void loadSample()}>Try a sample <Icon name="arrow" size={16} /></button></div>
          </div>
          <div className="relative -mt-6 h-44 px-3 sm:h-56 md:-ml-14 md:mt-0 md:h-full md:px-0 lg:-ml-10"><div className="absolute inset-0 sm:inset-x-4 md:inset-0"><HeroArtwork /></div></div>
        </section>

        <section aria-labelledby="snapshot-title" className="mt-7">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1"><h2 id="snapshot-title" className={`${heading} text-2xl`}>Your snapshot</h2><p className="flex items-center gap-2 text-sm font-medium text-muted"><Icon name="calendar" size={16} />{fmtDate(new Date())}</p></div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              { icon: 'file', tone: 'bg-mint', label: 'Active documents', value: doc.loaded ? '1' : '0', detail: doc.loaded ? fileName : 'Ready for your first PDF', target: 'documents' },
              { icon: 'quiz', tone: 'bg-lilac', label: 'Quizzes completed', value: String(scores.length), detail: scores.length ? `${average}% average score` : 'Your results appear here', target: 'progress' },
              { icon: 'calendar', tone: 'bg-peach', label: 'Planner tasks', value: `${completed}/${tasks.length}`, detail: `${tasks.length - completed} still to do`, target: 'planner' },
            ].map(stat => <button key={stat.label} onClick={() => go(stat.target)} className={`${surface} group flex min-w-0 cursor-pointer items-start gap-3 p-4 text-left transition hover:-translate-y-0.5 hover:border-[#8ba796] sm:p-4 xl:p-5`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-pine ${stat.tone}`}><Icon name={stat.icon} /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-muted">{stat.label}</span><span className={`${heading} my-1 block text-[30px]`}>{stat.value}</span><span className="block truncate text-sm text-muted" title={stat.detail}>{stat.detail}</span></span><Icon name="diagonal" size={16} />
            </button>)}
          </div>
        </section>

        <section aria-labelledby="tools-title" className="mt-8 motion-safe:animate-reveal motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_cover_25%]">
          <div className="mb-4"><h2 id="tools-title" className={`${heading} text-[28px]`}>Study toolkit</h2><p className="mt-1 text-sm leading-6 text-muted">Pick a tool and get back into the flow.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {tools.map((tool, index) => <button key={tool.id} onClick={() => go(tool.id)} className={`${surface} group flex min-w-0 cursor-pointer flex-col items-start p-5 text-left transition hover:-translate-y-1 hover:border-[#8ba796] hover:shadow-[0_10px_24px_#203b2712]`}>
              <span className="mb-4 flex w-full items-start justify-between"><span className={`grid size-11 place-items-center rounded-xl text-pine ${tool.tone}`}><Icon name={tool.icon} /></span><span className="rounded-full border border-line px-2.5 py-1 font-mono text-xs font-semibold text-muted">0{index + 1}</span></span>
              <span className={`${heading} text-[22px]`}>{tool.label}</span><span className="mb-4 mt-1.5 flex-1 text-sm leading-6 text-muted">{tool.description}</span><span className="inline-flex min-h-8 items-center gap-2 text-sm font-bold text-pine">{tool.action}<span className="transition-transform group-hover:translate-x-1"><Icon name="arrow" size={16} /></span></span>
            </button>)}
          </div>
        </section>
        <section aria-labelledby="up-next" className={`${surface} mt-7 p-4 sm:p-6 motion-safe:animate-reveal motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_cover_25%]`}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 id="up-next" className={`${heading} text-2xl`}>Up next</h2><button className={secondary} onClick={() => go('planner')}>View planner <Icon name="arrow" size={17} /></button></div>
          {tasks.some(item => !item.completed) ? taskList(tasks.filter(item => !item.completed).sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 3)) : <p className="mt-4 text-sm text-muted">Nothing due. Add a study task in your planner.</p>}
        </section>
      </div> : <div key={view} className="motion-safe:animate-arrive">
        <div className="mb-6 rounded-[26px] border border-[#c5c3ec] bg-[#e0e0fa] p-6 sm:p-9">
          <span className="mb-3 grid size-11 place-items-center rounded-xl bg-paper text-pine"><Icon name={active.icon} /></span>
          <h1 className={`${heading} text-4xl text-pine sm:text-5xl`}>{active.title}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">{tools.find(tool => tool.id === view)?.description || 'See how your practice adds up over time.'}</p>
        </div>
        <section aria-label={active.title} className={`${surface} p-4 sm:p-7`}>
          {['chat', 'summary', 'quiz', 'flashcards'].includes(view) && !canStudy && <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl bg-mint p-3 text-sm"><span>{doc.loaded ? 'This PDF can’t be processed in demo mode.' : 'Load a document to use this tool.'}</span><button disabled={disabled} className={primary} onClick={() => void loadSample()}>Load sample</button></div>}
          {view === 'documents' && <>
            <h2 className={`${heading} text-2xl`}>Current study material</h2>
            <div className="my-5 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-canvas p-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint text-pine"><Icon name="file" /></span><div className="min-w-0 flex-1"><p className="break-all font-bold">{doc.loaded ? fileName : 'No PDF selected'}</p><p className="mt-1 text-sm text-muted">{doc.loaded && doc.pages ? `${doc.pages} pages` : doc.loaded ? online ? 'Ready to study' : 'File selected for this session' : 'Upload a PDF or start with a sample guide.'}</p></div>
              {doc.loaded && <button disabled={disabled} className={secondary} onClick={() => void perform(async () => { if (online) { await api('/api/document', 'DELETE'); await api('/api/overview') } resetDocument({ loaded: false }) }, 'Document removed.')}>Remove</button>}
            </div>
            <div className="flex flex-wrap gap-3"><button disabled={disabled} className={primary} onClick={() => upload.current?.click()}><Icon name="upload" size={17} /> Upload a PDF</button><button disabled={disabled} className={secondary} onClick={() => void loadSample()}>Load sample</button></div>
            {mode === 'demo' && <p className="mt-4 text-sm text-muted">The demo uses sample material. Uploaded file contents aren’t read or stored.</p>}
          </>}
          {view === 'chat' && <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className={`${heading} text-2xl`}>Ask about your notes</h2><button disabled={disabled || !chat.length} className={secondary} onClick={() => void perform(async () => { if (online) await api('/api/chat/history', 'DELETE'); setChat([]) }, 'Chat cleared.')}>Clear chat</button></div>
            {!chat.length ? <p className="mb-4 text-sm text-muted">{online ? 'Try asking for an explanation of a concept from your document.' : 'Try “What is working memory?” with the sample guide.'}</p> : <div aria-live="polite" className="mb-5 grid max-h-[48dvh] gap-3 overflow-y-auto">{chat.map((entry, index) => <div key={index} className="min-w-0 space-y-2 text-sm leading-6">{entry.question && <p className="break-words rounded-xl bg-mint p-3"><strong>You:</strong> {entry.question}</p>}<p className="break-words rounded-xl bg-canvas p-3"><strong>{entry.role === 'user' ? 'You' : 'Study notes'}:</strong> {entry.answer || entry.response || entry.content}</p></div>)}</div>}
            <form onSubmit={ask} className="flex flex-wrap gap-3"><input aria-label="Your question" className={`${field} flex-1 basis-52`} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask a question…" required /><button disabled={studyDisabled || !question.trim()} className={primary}>Send <Icon name="arrow" size={17} /></button></form>
          </>}
          {view === 'summary' && <>
            <h2 className={`${heading} mb-4 text-2xl`}>Make a revision summary</h2>
            <div className="flex flex-wrap items-end gap-3"><label className="text-sm font-semibold">Length<select className={`${field} mt-1`} value={amount} onChange={event => setAmount(Number(event.target.value))}><option value={2}>2 sentences</option><option value={3}>3 sentences</option><option value={4}>4 sentences</option></select></label><button disabled={studyDisabled} className={primary} onClick={() => void perform(async () => setSummary(online ? (await api('/api/summary', 'POST', { sentences: amount })).summary : material.slice(0, amount).map(item => item.definition).join(' ')), 'Summary ready.')}>Generate summary</button>
              {summary && <button className={secondary} onClick={() => { const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = 'StudySphere_Summary.txt'; a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000) }}>Download summary</button>}</div>
            {summary && <p className="mt-5 whitespace-pre-wrap break-words rounded-2xl bg-mint p-4 leading-7">{summary}</p>}
          </>}
          {view === 'quiz' && <>
            <h2 className={`${heading} mb-4 text-2xl`}>Check your understanding</h2>
            <div className="flex flex-wrap items-end gap-3"><label className="text-sm font-semibold">Questions<select className={`${field} mt-1`} value={amount} onChange={event => setAmount(Number(event.target.value))}><option value={2}>2 questions</option><option value={3}>3 questions</option><option value={4}>4 questions</option></select></label><button disabled={studyDisabled} className={primary} onClick={generateQuiz}>Generate quiz</button></div>
            {quiz && <form className="mt-6 space-y-5" onSubmit={submitQuiz}>{quiz.questions.map((item, index) => <fieldset key={index} className="min-w-0 space-y-2"><legend className="mb-2 font-semibold">{index + 1}. {item.question}</legend>{item.options.map(option => <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line px-3 py-2 text-sm has-[:checked]:bg-mint" key={option}><input type="radio" required name={`question-${index}`} checked={answers[index] === option} onChange={() => setAnswers(current => ({ ...current, [index]: option }))} className="accent-pine" />{option}</label>)}</fieldset>)}<button disabled={disabled} className={primary}>Submit answers</button></form>}
            {result && <div className={`${result.percentage >= 70 ? 'bg-mint' : 'bg-peach'} mt-5 rounded-2xl p-4`}><p className={`${heading} text-3xl`}>{result.percentage}%</p><p className="mt-1 text-sm text-muted">Quiz complete. Your result is in Progress.</p></div>}
          </>}
          {view === 'flashcards' && <>
            <button disabled={studyDisabled} className={primary} onClick={() => void perform(async () => { setCards(online ? (await api('/api/flashcards/generate', 'POST', { count: 16 })).cards || [] : material); setCardIndex(0); setFlipped(false) }, 'Flashcards ready.')}>Generate flashcards</button>
            {cards.length > 0 && <div className="mt-5"><button aria-pressed={flipped} onClick={() => setFlipped(current => !current)} className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-lilac p-5 text-center transition active:scale-[.99]"><span className={eyebrow}>{flipped ? 'Answer' : 'Prompt'}</span><span className={`${heading} break-words text-xl sm:text-2xl`}>{flipped ? cards[cardIndex].back || cards[cardIndex].answer || cards[cardIndex].definition : cards[cardIndex].front || cards[cardIndex].question || cards[cardIndex].term}</span><span className="text-sm text-muted">Tap to flip</span></button>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><button className={secondary} disabled={cardIndex === 0} onClick={() => { setCardIndex(i => i - 1); setFlipped(false) }}>Previous</button><span className="text-sm text-muted">{cardIndex + 1} / {cards.length}</span><button className={secondary} disabled={cardIndex === cards.length - 1} onClick={() => { setCardIndex(i => i + 1); setFlipped(false) }}>Next</button></div>
            </div>}
          </>}
          {view === 'planner' && <>
            <h2 className={`${heading} text-2xl`}>Your study plan</h2><p className="mt-2 text-sm text-muted">{completed} of {tasks.length} tasks complete</p>
            <form onSubmit={addTask} className="my-5 flex flex-wrap items-end gap-3"><label className="flex-1 basis-48 text-sm font-semibold">Task<input className={`${field} mt-1`} value={task} onChange={event => setTask(event.target.value)} placeholder="e.g. Review chapter four" required /></label><label className="min-w-0 text-sm font-semibold">Due date<input className={`${field} mt-1`} type="date" value={due} onChange={event => setDue(event.target.value)} required /></label><button disabled={disabled} className={primary}><Icon name="plus" size={17} /> Add task</button></form>
            {tasks.length ? taskList(tasks) : <p className="text-sm text-muted">Your planner is clear. Add a task to get started.</p>}
          </>}
          {view === 'progress' && <>
            <h2 className={`${heading} text-2xl`}>Quiz performance</h2>
            <div className="my-5 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-mint p-4"><p className="text-sm text-muted">Quizzes completed</p><p className={`${heading} mt-1 text-3xl`}>{scores.length}</p></div><div className="rounded-2xl bg-lilac p-4"><p className="text-sm text-muted">Average score</p><p className={`${heading} mt-1 text-3xl`}>{scores.length ? `${average}%` : '—'}</p></div></div>
            {scores.length ? <ol className="space-y-3" aria-label="Recent quiz scores">{scores.slice(-8).map((score, index) => <li key={index} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 text-sm"><span>Quiz {Math.max(0, scores.length - 8) + index + 1}</span><div className="h-2 overflow-hidden rounded-full bg-lilac"><div className="h-full rounded-full bg-[#5852a4]" style={{ width: `${Math.max(0, Math.min(100, score.percentage))}%` }} /></div><span className="min-w-10 text-right font-bold">{score.percentage}%</span></li>)}</ol> : <p className="text-sm text-muted">Take a quiz to start tracking your results.</p>}
          </>}
        </section>
      </div>}
      <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm text-muted"><span className="font-bold text-pine">StudySphere · Made by Akash Usiyal</span><span>{online ? 'Connected to your study backend' : mode === 'checking' ? 'Checking backend connection' : 'Demo mode · Changes aren’t saved after refresh'}</span></footer>
    </main>

    {modal === 'menu' && <Modal title="Workspace" onClose={() => setModal(null)}><nav aria-label="Mobile workspace" className="space-y-1">{nav.map(item => <button key={item.id} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined} className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-pine ${view === item.id ? 'bg-mint' : 'hover:bg-canvas'}`}><Icon name={item.icon} />{item.title}</button>)}</nav></Modal>}
    {modal === 'search' && <Modal title="Quick search" onClose={() => setModal(null)}><input autoFocus aria-label="Filter study tools" placeholder="Find a study tool…" className={`${field} mb-3`} value={filter} onChange={event => setFilter(event.target.value)} /><div className="space-y-1">{nav.filter(item => item.title.toLowerCase().includes(filter.trim().toLowerCase())).map(item => <button key={item.id} onClick={() => go(item.id)} className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold text-pine hover:bg-mint"><Icon name={item.icon} />{item.title}<span className="ml-auto"><Icon name="arrow" size={16} /></span></button>)}{!nav.some(item => item.title.toLowerCase().includes(filter.trim().toLowerCase())) && <p className="p-3 text-sm text-muted">No matching study tools.</p>}</div></Modal>}
  </div>
}
