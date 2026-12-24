// Strip hidden files and client source maps the Sites uploader refuses while
// preserving the Worker source map Wrangler requires for its generated bundle.
import { existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  const isWorkerOutput = existsSync(join(dir, 'wrangler.json'))
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || (name.endsWith('.map') && !isWorkerOutput)) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(fileURLToPath(new URL('../dist', import.meta.url)))
