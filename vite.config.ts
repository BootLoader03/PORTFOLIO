import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

import { handleKai } from './server/kai.ts'

type MinimalResponse = {
  statusCode: number
  setHeader(name: string, value: string): void
  end(body?: string): void
}

type MinimalRequest = {
  url?: string
  method?: string
  headers: Record<string, string | string[] | undefined>
  on(event: 'data', listener: (chunk: Uint8Array) => void): void
  on(event: 'end', listener: () => void): void
  on(event: 'error', listener: (error: unknown) => void): void
}

function writeResponse(res: MinimalResponse) {
  return (response: Response) => {
    res.statusCode = response.status
    response.headers.forEach((value, key) => res.setHeader(key, value))
    void response.text().then((text) => res.end(text))
  }
}

// Runs the KAI API inside the Vite dev server, so the Gemini key stays on the
// server and the browser only calls same-origin /api/kai routes.
function kaiDevApi(env: Record<string, string>): Plugin {
  return {
    name: 'kai-dev-api',
    configureServer(server) {
      server.middlewares.use((rawReq, res, next) => {
        const req = rawReq as unknown as MinimalRequest
        const url = req.url ?? ''
        if (!url.startsWith('/api/kai')) {
          next()
          return
        }
        if (req.method === 'GET' || req.method === 'HEAD') {
          void handleKai(new Request(`http://localhost${url}`, { method: 'GET' }), env).then(writeResponse(res))
          return
        }
        const chunks: Uint8Array[] = []
        let total = 0
        let tooLarge = false
        req.on('data', (chunk) => {
          total += chunk.length
          if (total > 16_000_000) {
            tooLarge = true
            return
          }
          chunks.push(chunk)
        })
        req.on('end', () => {
          if (tooLarge) {
            res.statusCode = 413
            res.setHeader('content-type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: 'too-large' }))
            return
          }
          const body = new Uint8Array(total)
          let offset = 0
          for (const chunk of chunks) {
            body.set(chunk, offset)
            offset += chunk.length
          }
          const rawType = req.headers['content-type']
          const contentType = typeof rawType === 'string' ? rawType : 'application/json'
          const request = new Request(`http://localhost${url}`, {
            method: req.method ?? 'POST',
            headers: { 'content-type': contentType },
            body,
          })
          void handleKai(request, env).then(writeResponse(res))
        })
        req.on('error', () => {
          res.statusCode = 400
          res.end(JSON.stringify({ error: 'bad-request' }))
        })
      })
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // The site is static in the browser. The Cloudflare worker is built for
    // production; the dev server runs plain Vite with the KAI API middleware.
    plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [kaiDevApi(env)])],
    server: { port: 5173, strictPort: false },
  }
})
