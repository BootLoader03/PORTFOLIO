# Abhipriyo Kabi — Portfolio

A dark, animated personal portfolio for Abhipriyo Kabi: hero, about, journey,
selected work with live demos, toolkit, credentials, contact and an AI assistant
that answers only from his public profile.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/saas_landing/index.js (Worker)
```

## Edit it

- `src/portfolio.ts` holds every fact, link and piece of copy. Start there.
- `src/sections/*` are the page sections. `src/App.tsx` stacks them in order.
- `src/styles.css` holds the design tokens (colours, radii, fonts, keyframes)
  and shared utilities. Bordered surfaces use the `depth` utility.
- `src/lib/agent.ts` holds the assistant's local knowledge and matching
  logic. `src/components/AgentChat.tsx` is the chat panel.
- `server/kai.ts` is the assistant handler. Chat answers and session summaries
  use the free Google Gemini API. Voice transcription also uses Gemini. If an
  Anthropic key is set, chat and summaries use Claude instead (paid). Keys stay
  on the server. `src/lib/kai.ts` asks that server and falls back to the local
  brain when no key is set or the request fails.
- `src/worker/index.ts` is a Cloudflare Worker that serves the assistant API
  routes and the static assets.

## Turn on the full AI

1. Get a free Gemini API key at https://aistudio.google.com/apikey. No payment
   is needed.
2. Copy `.env.example` to `.env` and put the key in `GEMINI_API_KEY`.
3. Restart `bun run dev`.

Without a key, the assistant answers only from its local knowledge about Abhi,
and voice input uses the browser's speech recognition.

Optional paid upgrade: add `ANTHROPIC_API_KEY` to use Claude for chat and
summaries. Claude has no free API tier.

For production, set the secret on the Worker: `wrangler secret put GEMINI_API_KEY`.

The dev server runs plain Vite with the KAI API middleware. The Cloudflare
plugin runs only for builds.
