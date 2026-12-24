// Client side of KAI. It asks the server (Gemini) first. If the server has no
// key or the request fails, it falls back to the built-in local brain.
import { askAgent, isHarmful, type AgentReply } from './agent'

export type HistoryMessage = { role: 'user' | 'assistant'; content: string }
export type KaiStatus = { ready: boolean; model?: string; transcribe?: boolean }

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
      body: JSON.stringify({ messages: [...history, { role: 'user', content: question }].slice(-8) }),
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
