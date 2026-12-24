// The Worker in front of the static site. It handles the assistant API routes
// (Claude chat and summaries, plus voice transcription) and serves the built
// assets. Any other route falls back to index.html for client-side routes.
import { handleKai } from '../../server/kai.ts'

type Env = {
  ASSETS: Fetcher
  ANTHROPIC_API_KEY?: string
  CLAUDE_MODEL?: string
  GEMINI_API_KEY?: string
  GEMINI_TRANSCRIBE_MODEL?: string
}

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/kai' || url.pathname.startsWith('/api/kai/')) {
      return handleKai(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}
