import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp, RotateCcw, Square, Volume2, VolumeX, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { starterQuestions } from '../lib/agent'
import { cx } from '../lib/cx'
import { askKai, getKaiStatus, summarizeSession, type HistoryMessage } from '../lib/kai'
import {
  canRecord,
  createRecognition,
  speechInputSupported,
  speakText,
  startRecording,
  stopSpeaking,
  transcribeAudio,
  type Recognition,
  type Recorder,
} from '../lib/speech'
import { BrandMark } from './BrandMark'

type ChatMessage = {
  id: number
  role: 'user' | 'assistant'
  text: string
  suggestions?: string[]
}

const greeting: ChatMessage = {
  id: 0,
  role: 'assistant',
  text: "Hi, I'm Abhi's AI assistant. Ask me anything in the world, or tap the orb to start listening. Press stop when you are done and I will summarize the session.",
  suggestions: starterQuestions,
}

const ease = [0.22, 1, 0.36, 1] as const
// Safety cap for a single continuous listening session (30 minutes).
const SESSION_LIMIT_MS = 30 * 60_000

function reduceMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function TypedAnswer({ text, onDone }: { text: string; onDone: () => void }) {
  const [count, setCount] = useState(() => (reduceMotion() ? text.length : 0))
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    if (count >= text.length) return
    const timer = window.setTimeout(() => {
      setCount((value) => Math.min(text.length, value + 2))
    }, 16)
    return () => window.clearTimeout(timer)
  }, [count, text.length])

  useEffect(() => {
    if (count >= text.length) doneRef.current()
  }, [count, text.length])

  return (
    <span className="whitespace-pre-line">
      {text.slice(0, count)}
      {count < text.length && <span aria-hidden className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-white/80" />}
    </span>
  )
}

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1.5 py-2">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-2 rounded-full bg-white/80"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.14, ease: 'easeInOut' }}
        />
      ))}
    </span>
  )
}

// A silver infinity loop. It rotates all the time and speeds up when KAI works.
function InfinityOrb({ active, calm }: { active: boolean; calm: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="relative grid size-full place-items-center"
      animate={
        active
          ? { scale: [1, 1.07, 1] }
          : calm
            ? { scale: [1, 1.025, 1] }
            : { scale: [1, 1.045, 0.99, 1.045, 1] }
      }
      transition={{
        duration: active ? 0.85 : calm ? 3.8 : 0.62,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <motion.span
        className="relative block w-[88%]"
        animate={{ rotate: 360 }}
        transition={{ duration: active ? 2.6 : 11, repeat: Infinity, ease: 'linear' }}
      >
        <svg
          viewBox="0 0 200 100"
          className="block h-auto w-full overflow-visible drop-shadow-[0_0_20px_rgba(226,232,240,0.55)]"
          aria-hidden
        >
          <defs>
            <linearGradient id="kai-infinity-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#cdd3db" />
              <stop offset="75%" stopColor="#8a919b" />
              <stop offset="100%" stopColor="#eef1f5" />
            </linearGradient>
          </defs>
          <path
            d="M100 50 C85 25 55 13 34 27 C13 41 13 59 34 73 C55 87 85 75 100 50 C115 25 145 13 166 27 C187 41 187 59 166 73 C145 87 115 75 100 50"
            fill="none"
            stroke="url(#kai-infinity-stroke)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </motion.span>
  )
}

export function AgentChat({ open, autoListen = false, onClose }: { open: boolean; autoListen?: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [summarizing, setSummarizing] = useState(false)
  const [streamingId, setStreamingId] = useState<number | null>(null)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [interim, setInterim] = useState('')
  const [elapsed, setElapsed] = useState(0)
  const [notice, setNotice] = useState('')
  const [serverReady, setServerReady] = useState(false)
  const [transcribeReady, setTranscribeReady] = useState(false)

  const idRef = useRef(1)
  const lastTopicRef = useRef<string | null>(null)
  const runRef = useRef(0)
  const recorderRef = useRef<Recorder | null>(null)
  const recordTimerRef = useRef<number | null>(null)
  const tickerRef = useRef<number | null>(null)
  const recognitionRef = useRef<Recognition | null>(null)
  const transcriptRef = useRef('')
  const sessionTextRef = useRef('')
  const sessionActiveRef = useRef(false)
  const openRef = useRef(open)
  const speechSeqRef = useRef(0)
  const soundRef = useRef(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const answerRef = useRef<HTMLDivElement>(null)

  const busy = thinking || streamingId !== null || transcribing || summarizing || listening
  const voiceReady = serverReady && transcribeReady ? canRecord() : speechInputSupported()

  useEffect(() => {
    soundRef.current = soundOn
  }, [soundOn])

  useEffect(() => {
    openRef.current = open
  }, [open])

  useEffect(() => {
    if (!open) return
    let alive = true
    void getKaiStatus().then((status) => {
      if (alive) {
        setServerReady(status.ready)
        setTranscribeReady(Boolean(status.transcribe))
      }
    })
    if (autoListen) {
      const timer = window.setTimeout(() => {
        if (alive) void startSession()
      }, 380)
      return () => {
        alive = false
        window.clearTimeout(timer)
      }
    }
    return () => {
      alive = false
    }
  }, [open, autoListen])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        cancelSession()
        cancelSpeech()
        runRef.current += 1
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open, onClose])

  useEffect(() => {
    if (open) return
    cancelSession()
    cancelSpeech()
    runRef.current += 1
  }, [open])

  useEffect(() => {
    return () => {
      runRef.current += 1
      cancelSession()
      stopSpeaking()
    }
  }, [])

  function cancelSpeech() {
    speechSeqRef.current += 1
    stopSpeaking()
    setSpeaking(false)
  }

  function clearRecordTimer() {
    if (recordTimerRef.current) {
      window.clearTimeout(recordTimerRef.current)
      recordTimerRef.current = null
    }
  }

  function clearTicker() {
    if (tickerRef.current) {
      window.clearInterval(tickerRef.current)
      tickerRef.current = null
    }
  }

  function startTicker() {
    clearTicker()
    setElapsed(0)
    tickerRef.current = window.setInterval(() => {
      setElapsed((value) => value + 1)
    }, 1000)
  }

  function abortRecognition() {
    const recognition = recognitionRef.current
    recognitionRef.current = null
    if (recognition) {
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
      try {
        recognition.abort()
      } catch {
        // The browser already stopped it.
      }
    }
  }

  // Stops mic capture without transcribing or summarizing.
  function cancelSession() {
    sessionActiveRef.current = false
    clearRecordTimer()
    clearTicker()
    const recorder = recorderRef.current
    recorderRef.current = null
    if (recorder) recorder.cancel()
    abortRecognition()
    transcriptRef.current = ''
    sessionTextRef.current = ''
    setInterim('')
    setListening(false)
  }

  function send(value?: string) {
    const text = (value ?? input).trim()
    if (!text || busy) return
    cancelSpeech()
    setNotice('')
    const userMessage: ChatMessage = { id: idRef.current++, role: 'user', text }
    const history: HistoryMessage[] = messages
      .filter((message) => message.id !== 0)
      .slice(-12)
      .map((message) => ({ role: message.role, content: message.text }))
    setMessages((current) => [...current, userMessage])
    setInput('')
    setThinking(true)
    const run = (runRef.current += 1)

    void askKai(text, history, lastTopicRef.current).then((reply) => {
      if (runRef.current !== run) return
      lastTopicRef.current = reply.topic
      const assistantMessage: ChatMessage = {
        id: idRef.current++,
        role: 'assistant',
        text: reply.text,
        suggestions: reply.suggestions,
      }
      setThinking(false)
      setMessages((current) => [...current, assistantMessage])
      setStreamingId(assistantMessage.id)
      if (soundRef.current) {
        const seq = (speechSeqRef.current += 1)
        setSpeaking(true)
        speakText(reply.text, {
          onEnd: () => {
            if (speechSeqRef.current === seq) setSpeaking(false)
          },
        })
      }
    })
  }

  function startBrowserSession() {
    const first = createRecognition(true)
    if (!first) {
      setNotice('Voice input is not supported in this browser. Please type below.')
      return
    }
    transcriptRef.current = ''
    sessionTextRef.current = ''
    setInterim('')
    setNotice('')
    sessionActiveRef.current = true
    setListening(true)
    startTicker()

    const attach = (recognition: Recognition) => {
      recognitionRef.current = recognition
      let instanceFinal = ''
      recognition.onresult = (event) => {
        instanceFinal = ''
        let instanceInterim = ''
        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i]
          if (!result || result.length === 0) continue
          if (result.isFinal) instanceFinal += `${result[0].transcript} `
          else instanceInterim += result[0].transcript
        }
        const combined = `${sessionTextRef.current} ${instanceFinal}`.trim()
        transcriptRef.current = combined
        setInterim(`${combined}${instanceInterim ? ` ${instanceInterim}` : ''}`.trim())
      }
      recognition.onerror = (event) => {
        if (recognitionRef.current !== recognition) return
        recognitionRef.current = null
        const code = event.error ?? ''
        if (code === 'no-speech' || code === 'aborted') {
          if (sessionActiveRef.current) {
            sessionTextRef.current = transcriptRef.current
            try {
              attach(createRecognition(true) ?? recognition)
            } catch {
              finishBrowserSession()
            }
          }
          return
        }
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setNotice('Microphone access is blocked. Allow it in your browser, or type below.')
        } else if (code === 'network') {
          setNotice('Voice input is not available in this browser right now. Please type below.')
        } else {
          setNotice('Voice input stopped. Tap the orb to try again, or type below.')
        }
        finishBrowserSession(code === 'network' || code === 'not-allowed' || code === 'service-not-allowed' ? false : true)
      }
      recognition.onend = () => {
        if (recognitionRef.current !== recognition) return
        if (!sessionActiveRef.current) return
        // Continuous mode: keep the microphone open until the user stops it.
        sessionTextRef.current = transcriptRef.current
        const next = createRecognition(true)
        if (!next) {
          finishBrowserSession()
          return
        }
        try {
          attach(next)
        } catch {
          finishBrowserSession()
        }
      }
      try {
        recognition.start()
      } catch {
        recognitionRef.current = null
        if (sessionActiveRef.current) {
          setNotice('Voice input could not start. You can type below.')
          finishBrowserSession(false)
        }
      }
    }

    attach(first)
  }

  async function startRecordingSession() {
    try {
      const recorder = await startRecording()
      if (!openRef.current) {
        recorder.cancel()
        return
      }
      recorderRef.current = recorder
      transcriptRef.current = ''
      setInterim('')
      setNotice('')
      sessionActiveRef.current = true
      setListening(true)
      startTicker()
      clearRecordTimer()
      recordTimerRef.current = window.setTimeout(() => {
        void stopSession()
      }, SESSION_LIMIT_MS)
    } catch (error) {
      const name = (error as { name?: string } | null)?.name ?? ''
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        setNotice('Microphone access is blocked. Allow it in your browser, or type below.')
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setNotice('No microphone was found. You can type below instead.')
      } else {
        setNotice('Microphone could not start. You can type below instead.')
      }
    }
  }

  async function startSession() {
    if (busy) return
    cancelSpeech()
    setNotice('')
    const status = await getKaiStatus()
    setServerReady(status.ready)
    setTranscribeReady(Boolean(status.transcribe))
    if (!openRef.current) return
    if (status.ready && status.transcribe && canRecord()) {
      void startRecordingSession()
    } else {
      startBrowserSession()
    }
  }

  async function summarizeAndShow(transcript: string) {
    const clean = transcript.trim()
    if (!clean) {
      setNotice("I didn't hear anything. Tap the orb and try again.")
      return
    }
    setSummarizing(true)
    const run = (runRef.current += 1)
    try {
      const result = await summarizeSession(clean)
      if (runRef.current !== run) return
      const text = `Summary: ${result.summary}\n\nKey points to remember:\n${result.points
        .map((point, index) => `${index + 1}. ${point}`)
        .join('\n')}`
      const assistantMessage: ChatMessage = {
        id: idRef.current++,
        role: 'assistant',
        text,
        suggestions: starterQuestions,
      }
      setMessages((current) => [...current, assistantMessage])
      setStreamingId(assistantMessage.id)
      if (soundRef.current) {
        const seq = (speechSeqRef.current += 1)
        setSpeaking(true)
        speakText(text, {
          onEnd: () => {
            if (speechSeqRef.current === seq) setSpeaking(false)
          },
        })
      }
    } catch {
      setNotice('I could not summarize the session. Please try again.')
    } finally {
      if (runRef.current === run) setSummarizing(false)
    }
  }

  // Browser speech fallback: stop the loop and summarize what was heard.
  function finishBrowserSession(summarize = true) {
    sessionActiveRef.current = false
    clearTicker()
    abortRecognition()
    const text = transcriptRef.current.trim()
    transcriptRef.current = ''
    sessionTextRef.current = ''
    setInterim('')
    setListening(false)
    if (summarize) void summarizeAndShow(text)
    else if (!text) setNotice("I didn't hear anything. Tap the orb and try again.")
  }

  async function stopRecordingSession() {
    sessionActiveRef.current = false
    clearRecordTimer()
    clearTicker()
    const recorder = recorderRef.current
    recorderRef.current = null
    if (!recorder) return
    setListening(false)
    setInterim('')
    setTranscribing(true)
    try {
      const blob = await recorder.stop()
      if (blob.size < 1200) {
        setNotice("I didn't hear anything. Tap the orb and try again.")
        return
      }
      const text = (await transcribeAudio(blob)).trim()
      if (!text) {
        setNotice("I didn't hear anything. Tap the orb and try again.")
        return
      }
      setTranscribing(false)
      await summarizeAndShow(text)
    } catch {
      setNotice('Voice input could not be understood. Please type below.')
    } finally {
      setTranscribing(false)
    }
  }

  // The stop icon: stop listening and summarize the full session.
  function stopSession() {
    if (!sessionActiveRef.current) return
    if (recorderRef.current) {
      void stopRecordingSession()
    } else {
      finishBrowserSession(true)
    }
  }

  function handleOrb() {
    if (thinking || transcribing || summarizing) return
    if (listening) {
      stopSession()
      return
    }
    if (streamingId !== null) setStreamingId(null)
    if (speaking) cancelSpeech()
    void startSession()
  }

  function reset() {
    cancelSession()
    cancelSpeech()
    runRef.current += 1
    setNotice('')
    setTranscribing(false)
    setSummarizing(false)
    lastTopicRef.current = null
    idRef.current = 1
    setMessages([greeting])
    setInput('')
    setThinking(false)
    setStreamingId(null)
  }

  function close() {
    cancelSession()
    cancelSpeech()
    runRef.current += 1
    onClose()
  }

  const lastUser = [...messages].reverse().find((message) => message.role === 'user')
  const lastAssistant = [...messages].reverse().find((message) => message.role === 'assistant')
  const showSuggestions =
    !busy && !listening && messages[messages.length - 1]?.role === 'assistant' && lastAssistant?.suggestions
  const questionText = listening
    ? interim || (elapsed > 0 ? `Listening for ${formatTime(elapsed)}…` : 'Listening…')
    : transcribing
      ? 'Transcribing…'
      : lastUser?.text
  const statusLabel = summarizing
    ? 'Summarizing session…'
    : thinking
      ? 'Thinking…'
      : transcribing
        ? 'Transcribing…'
        : listening
          ? `Listening ${formatTime(elapsed)} · press stop when done`
          : streamingId !== null
            ? 'Answering…'
            : speaking
              ? 'Speaking · tap the orb to interrupt'
              : voiceReady
                ? 'Tap the orb to talk · ask me anything'
                : 'Voice input not supported · type below'
  const orbActive = listening || thinking || transcribing || summarizing

  useEffect(() => {
    if (answerRef.current) answerRef.current.scrollTop = 0
  }, [lastAssistant?.id])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="kai"
          role="dialog"
          aria-modal="true"
          aria-label="Abhi's AI — portfolio assistant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease }}
          className="fixed inset-0 z-[95] flex flex-col overflow-hidden bg-bg/[0.94] backdrop-blur-2xl"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="grid-lines absolute inset-0 opacity-70" />
            <div className="noise absolute inset-0" />
            <motion.div
              className="absolute left-1/2 top-1/2 size-[min(78vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(226_232_240/0.1),transparent)] blur-3xl"
              animate={{ scale: [1, 1.12, 1], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute right-[-12%] top-[-10%] size-[52vw] rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.08),transparent)] blur-3xl" />
            <div className="absolute bottom-[-18%] left-[-10%] size-[46vw] rounded-full bg-[radial-gradient(closest-side,rgb(255_143_143/0.05),transparent)] blur-3xl" />
          </div>

          <header className="relative z-10 flex items-center justify-between gap-3 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="text-[15px] font-semibold leading-tight tracking-tight">
                  Abhi’s AI <span className="font-normal text-muted">· AI assistant</span>
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">Ask me anything</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const next = !soundOn
                  if (!next) cancelSpeech()
                  setSoundOn(next)
                }}
                aria-label={soundOn ? 'Mute voice answers' : 'Unmute voice answers'}
                title={soundOn ? 'Voice answers on' : 'Voice answers off'}
                className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
              >
                {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
              </button>
              <button
                type="button"
                onClick={reset}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
              >
                <RotateCcw className="size-4" />
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close the assistant"
                title="Close"
                className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
              >
                <X className="size-[18px]" />
              </button>
            </div>
          </header>

          <main className="no-scrollbar relative z-10 flex min-h-0 flex-1 flex-col items-center overflow-y-auto overscroll-contain px-5 py-2 sm:px-8">
            <div className="m-auto flex w-full flex-col items-center">
            <div className="flex min-h-[64px] w-full flex-col items-center justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={listening ? 'listening' : (lastUser?.id ?? 'intro')}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="text-center"
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-faint">
                    {listening ? 'Listening' : questionText ? 'You asked' : 'Voice first'}
                  </p>
                  {questionText ? (
                    <p className="mt-1.5 max-w-xl text-balance text-[15px] font-medium leading-snug text-fg/85 sm:text-[17px]">
                      {listening ? `“${questionText}”` : questionText}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[14px] text-muted sm:text-[15px]">
                      {voiceReady ? 'Tap the orb and ask me anything.' : 'Type a question below.'}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleOrb}
              aria-label={listening ? 'Stop listening and summarize' : speaking ? 'Interrupt the assistant and talk' : 'Tap to talk to the assistant'}
              className="group relative mt-5 grid size-[168px] shrink-0 place-items-center rounded-full sm:size-[204px]"
            >
              {(listening || speaking) &&
                [0, 1, 2].map((ring) => (
                  <motion.span
                    key={ring}
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-white/30"
                    animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: ring * 0.6, ease: 'easeOut' }}
                  />
                ))}
              <span
                aria-hidden
                className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(226_232_240/0.24),transparent)] blur-2xl transition-opacity duration-500"
                style={{ opacity: orbActive || speaking ? 1 : 0.6 }}
              />
              <span aria-hidden className="absolute -inset-4 animate-spin-slower rounded-full border border-dashed border-white/15" />
              <span aria-hidden className="absolute inset-[4%] rounded-full border border-white/10" />
              <span aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_35%_25%,rgb(255_255_255/0.14),transparent_58%)]" />
              <InfinityOrb active={orbActive} calm={!speaking} />
            </button>

            {/* Transparent stop icon: ends the listening session and summarizes it. */}
            <div className="mt-4 flex h-11 items-center justify-center">
              <AnimatePresence>
                {listening && (
                  <motion.button
                    key="stop"
                    type="button"
                    onClick={stopSession}
                    aria-label="Stop listening and summarize session"
                    title="Stop listening and summarize"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.2 }}
                    className="grid size-11 place-items-center rounded-full border border-white/20 bg-transparent text-white/75 backdrop-blur-sm transition-colors hover:border-white/50 hover:text-white"
                  >
                    <Square className="size-4 fill-current" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span
                className={cx(
                  'size-1.5 rounded-full',
                  orbActive ? 'animate-pulse bg-white' : speaking ? 'animate-pulse bg-white/80' : 'bg-white/40',
                )}
              />
              {statusLabel}
            </p>

            <div ref={answerRef} className="no-scrollbar mt-4 w-full max-w-xl overflow-y-auto px-1 sm:max-h-[26vh]">
              {thinking || summarizing ? (
                <div className="flex justify-center">
                  <ThinkingDots />
                </div>
              ) : lastAssistant ? (
                <p className="text-center text-[14px] leading-relaxed text-fg/90 sm:text-[15.5px]">
                  {streamingId === lastAssistant.id ? (
                    <TypedAnswer
                      text={lastAssistant.text}
                      onDone={() => setStreamingId((current) => (current === lastAssistant.id ? null : current))}
                    />
                  ) : (
                    lastAssistant.text
                  )}
                </p>
              ) : null}
            </div>

            {notice && <p className="mt-3 max-w-md text-center text-[12px] leading-relaxed text-accent-2">{notice}</p>}

            <div className="mt-4 flex min-h-[34px] flex-wrap items-center justify-center gap-2">
              {showSuggestions &&
                lastAssistant?.suggestions?.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => send(question)}
                    className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-[11.5px] leading-snug text-fg/80 backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-ink"
                  >
                    {question}
                  </button>
                ))}
            </div>
            </div>
          </main>

          <footer className="relative z-10 px-4 pb-5 pt-3 sm:px-8 sm:pb-7">
            <form
              onSubmit={(event) => {
                event.preventDefault()
                send()
              }}
              className="mx-auto flex w-full max-w-md items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pl-4 pr-1.5 backdrop-blur-xl transition-colors focus-within:border-white/40"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={280}
                disabled={thinking || listening || transcribing || summarizing}
                autoComplete="off"
                placeholder="Or type your question…"
                aria-label="Type a question for the assistant"
                className="min-w-0 flex-1 bg-transparent py-1.5 text-[13px] placeholder:text-faint focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send question"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-white/85 disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-faint"
              >
                <ArrowUp className="size-3.5" />
              </button>
            </form>
            <p className="mt-2.5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Tap the orb to talk · Type below · Stop to get a summary
            </p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
