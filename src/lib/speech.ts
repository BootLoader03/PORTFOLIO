// Browser voice helpers for KAI. Voice input uses the Web Speech API, which is
// available in Chrome, Edge and Safari. Voice output uses speechSynthesis.

export type RecognitionResult = { 0: { transcript: string }; isFinal: boolean; length: number }
export type RecognitionEvent = { results: ArrayLike<RecognitionResult> }

export interface Recognition {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start(): void
  stop(): void
  abort(): void
  onstart: (() => void) | null
  onend: (() => void) | null
  onerror: ((event: { error?: string }) => void) | null
  onresult: ((event: RecognitionEvent) => void) | null
}

type RecognitionCtor = new () => Recognition

function getCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const view = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return view.SpeechRecognition ?? view.webkitSpeechRecognition ?? null
}

export function speechInputSupported(): boolean {
  return getCtor() !== null
}

export function createRecognition(continuous = false): Recognition | null {
  const Ctor = getCtor()
  if (!Ctor) return null
  const recognition = new Ctor()
  recognition.lang = 'en-IN'
  recognition.continuous = continuous
  recognition.interimResults = true
  recognition.maxAlternatives = 1
  return recognition
}

export function speechOutputSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
}

// Keep spoken answers clean: no long URLs or currency symbols.
export function spokenText(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, '')
    .replace(/₹/g, ' rupees ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function speakText(text: string, handlers: { onEnd?: () => void } = {}): void {
  if (!speechOutputSupported()) {
    handlers.onEnd?.()
    return
  }
  const synth = window.speechSynthesis
  synth.cancel()
  const clean = spokenText(text)
  if (!clean) {
    handlers.onEnd?.()
    return
  }
  const utterance = new SpeechSynthesisUtterance(clean)
  // Jarvis-style voice: a calm British male voice, slightly lower and slower.
  const voices = synth.getVoices()
  const preferredNames = [
    'google uk english male',
    'microsoft ryan',
    'microsoft george',
    'microsoft thomas',
    'microsoft oliver',
    'daniel',
    'arthur',
    'oliver',
  ]
  const femaleNames = ['female', 'zira', 'samantha', 'susan', 'hazel', 'libby', 'sonia', 'karen', 'moira', 'tessa', 'victoria', 'fiona', 'serena', 'woman']
  function scoreVoice(item: SpeechSynthesisVoice): number {
    const name = item.name.toLowerCase()
    const lang = item.lang.toLowerCase()
    let score = 0
    if (preferredNames.some((preferred) => name.includes(preferred))) score += 8
    if (lang.startsWith('en-gb') || lang === 'en-uk') score += 5
    if (lang.startsWith('en')) score += 1
    if (femaleNames.some((word) => name.includes(word))) score -= 6
    return score
  }
  const voice = [...voices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0]
  if (voice && voice.lang.toLowerCase().startsWith('en')) {
    utterance.voice = voice
    utterance.lang = voice.lang
  } else {
    utterance.lang = 'en-GB'
  }
  utterance.rate = 0.96
  utterance.pitch = 0.82

  let ended = false
  let started = false
  const finish = () => {
    if (ended) return
    ended = true
    handlers.onEnd?.()
  }
  utterance.onstart = () => {
    started = true
  }
  utterance.onend = finish
  utterance.onerror = finish
  synth.speak(utterance)
  // If the browser has no audio output, voice output never starts. Reset the UI.
  window.setTimeout(() => {
    if (!started) finish()
  }, 4_000)
  // Some browsers never fire onend, so keep a safety timer.
  window.setTimeout(finish, Math.min(60_000, 3_500 + clean.length * 95))
}

export function stopSpeaking(): void {
  if (speechOutputSupported()) window.speechSynthesis.cancel()
}

// Voice capture for the KAI server. When the server has an AI key, audio is
// recorded in the browser and transcribed on the server. This works even when
// the browser's own speech service is not available.
export function canRecord(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia
  )
}

export type Recorder = {
  stop(): Promise<Blob>
  cancel(): void
}

export async function startRecording(): Promise<Recorder> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const chunks: BlobPart[] = []
  const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
  const mimeType = preferred.find((type) => MediaRecorder.isTypeSupported(type)) ?? ''
  // 32 kbps opus is good for speech and keeps long sessions small enough to upload.
  let recorder: MediaRecorder
  try {
    recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      audioBitsPerSecond: 32_000,
    })
  } catch {
    recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream)
  }
  const blobPromise = new Promise<Blob>((resolve) => {
    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) chunks.push(event.data)
    }
    recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' }))
  })
  const cleanup = () => stream.getTracks().forEach((track) => track.stop())
  recorder.start()
  return {
    stop() {
      try {
        if (recorder.state !== 'inactive') recorder.stop()
      } catch {
        // The recorder already stopped.
      }
      return blobPromise.finally(cleanup)
    },
    cancel() {
      try {
        if (recorder.state !== 'inactive') recorder.stop()
      } catch {
        // The recorder already stopped.
      }
      cleanup()
    },
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the recording.'))
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      const comma = result.indexOf(',')
      resolve(comma >= 0 ? result.slice(comma + 1) : result)
    }
    reader.readAsDataURL(blob)
  })
}

export async function transcribeAudio(blob: Blob): Promise<string> {
  const audio = await blobToBase64(blob)
  const response = await fetch('/api/kai/transcribe', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ audio, mimeType: blob.type || 'audio/webm' }),
  })
  if (!response.ok) throw new Error(`Transcription failed (${response.status})`)
  const data = (await response.json()) as { text?: unknown }
  return typeof data.text === 'string' ? data.text : ''
}
