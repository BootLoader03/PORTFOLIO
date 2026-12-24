// Client side of KAI. It asks the server (Gemini) first. If the server has no
// key or the request fails, it falls back to the built-in local brain.
import { askAgent, isHarmful, type AgentReply } from './agent'

export type HistoryMessage = { role: 'user' | 'assistant'; content: string }
export type KaiStatus = { ready: boolean; model?: string; transcribe?: boolean }
export type SessionSummary = { summary: string; points: string[] }

let statusPromise: Promise<KaiStatus> | null = null

// Asks the server once whether the full AI is switched on.
export function getKaiStatus(): Promise<KaiStatus> {
  if (!statusPromise) {
    statusPromise = fetch('/api/kai')
      .then(async (response) => {
        if (!response.ok) return { ready: false }
        const data = (await response.json()) as { ready?: unknown; model?: unknown; transcribe?: unknown }
        return {
          ready: Boolean(data.ready),
          model: typeof data.model === 'string' ? data.model : undefined,
          transcribe: Boolean(data.transcribe),
        }
      })
      .catch(() => ({ ready: false }))
  }
  return statusPromise
}

export async function askKai(
  question: string,
  history: HistoryMessage[],
  lastTopic: string | null = null,
): Promise<AgentReply> {
  // Safety and local fallback use the same rule-based brain.
  if (isHarmful(question)) return askAgent(question, lastTopic)
  const fallback = askAgent(question, lastTopic)

  const status = await getKaiStatus()
  if (!status.ready) return fallback

  try {
    const response = await fetch('/api/kai', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages: [...history, { role: 'user', content: question }].slice(-16) }),
    })
    if (!response.ok) return fallback
    const data = (await response.json()) as { text?: unknown }
    const text = typeof data.text === 'string' ? data.text.trim() : ''
    if (!text) return fallback
    return { text, topic: fallback.topic, suggestions: fallback.suggestions }
  } catch {
    return fallback
  }
}

// Basic offline summary when the server is not available.
function summarizeLocally(transcript: string): SessionSummary {
  const sentences = transcript
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 8)
  if (sentences.length === 0) return { summary: transcript.slice(0, 240), points: [transcript.slice(0, 120)] }
  const summary = sentences.slice(0, 2).join(' ').slice(0, 400)
  const points = sentences.slice(0, 5).map((item) => (item.length > 110 ? `${item.slice(0, 107)}...` : item))
  return { summary, points }
}

// Summarizes a full listening session and returns short key points.
export async function summarizeSession(transcript: string): Promise<SessionSummary> {
  const clean = transcript.trim()
  if (!clean) return { summary: '', points: [] }
  const status = await getKaiStatus()
  if (!status.ready) return summarizeLocally(clean)

  try {
    const response = await fetch('/api/kai/summary', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ transcript: clean.slice(0, 40_000) }),
    })
    if (!response.ok) return summarizeLocally(clean)
    const data = (await response.json()) as { summary?: unknown; points?: unknown }
    const summary = typeof data.summary === 'string' ? data.summary.trim() : ''
    const points = Array.isArray(data.points)
      ? data.points.filter((point): point is string => typeof point === 'string' && point.trim().length > 0).map((point) => point.trim())
      : []
    if (!summary) return summarizeLocally(clean)
    return { summary, points: points.length > 0 ? points : [summary] }
  } catch {
    return summarizeLocally(clean)
  }
}
