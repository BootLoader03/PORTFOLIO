import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const ease = [0.76, 0, 0.24, 1] as const

export function Intro({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let raf = 0
    let timeout = 0
    const start = performance.now()
    const duration = 1350

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      setCount(Math.round(progress * 100))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timeout = window.setTimeout(() => doneRef.current(), 260)
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timeout)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-bg px-6 py-6 sm:px-10 sm:py-8"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] top-[-20%] h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.16),transparent)] blur-3xl" />
        <div className="absolute bottom-[-25%] right-[-10%] h-[65vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.12),transparent)] blur-3xl" />
        <div className="grid-lines absolute inset-0" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-muted sm:text-[11px]"
      >
        <span>Portfolio / 2026</span>
        <span className="hidden sm:inline">Bengaluru, India</span>
      </motion.div>

      <div className="relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-accent sm:mb-6 sm:text-[11px]"
        >
          Quality · AI · Software
        </motion.p>
        <h1 className="text-[clamp(3.4rem,13vw,10.5rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease }}
            >
              Abhipriyo
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block font-serif font-normal italic text-accent"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease }}
            >
              Kabi
            </motion.span>
          </span>
        </h1>
      </div>

      <div className="relative">
        <div className="flex items-end justify-between gap-6">
          <p className="max-w-[220px] text-[13px] leading-relaxed text-muted sm:max-w-xs sm:text-sm">
            Reliable systems.
            <br />
            Real-world impact.
          </p>
          <span className="font-mono text-[clamp(2.2rem,7vw,4.5rem)] leading-none tracking-[-0.06em] text-fg tabular-nums">
            {String(count).padStart(3, '0')}
          </span>
        </div>
        <div className="mt-5 h-px w-full overflow-hidden bg-line-strong">
          <div className="h-full bg-accent transition-[width] duration-100 ease-linear" style={{ width: `${count}%` }} />
        </div>
      </div>
    </motion.div>
  )
}
