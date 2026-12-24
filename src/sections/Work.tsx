import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowUpRight, Check, MousePointer2, Pause, Play, RotateCcw, Sparkles, Users, Wallet } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { GitHubIcon } from '../components/GitHubIcon'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { cx } from '../lib/cx'
import { projects } from '../portfolio'

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 border-t border-line py-28 sm:py-36">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel index="03">Selected work</SectionLabel>
            <h2 className="mt-5 text-balance text-[clamp(2.5rem,4.8vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Built to understand
              <br />
              <span className="font-serif font-normal italic text-accent">how things work.</span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              Two personal builds from 2024 — one about the logic behind shared money, the other about the foundations
              of interactive worlds.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="depth relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <Sparkles className="size-3.5 text-accent" />
              Personal builds · 2024
            </span>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05}>
              <article className="depth relative overflow-hidden rounded-[30px] bg-surface">
                <div className={cx('grid lg:grid-cols-2', project.reverse && 'lg:[&>*:first-child]:order-2')}>
                  <div className="relative flex flex-col p-7 sm:p-9 lg:p-11">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-accent">{project.index}</span>
                      <span aria-hidden className="h-px w-8 bg-line-strong" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                        Personal project · {project.year}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-serif text-[24px] italic leading-tight text-accent-2">{project.subtitle}</p>
                    <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-muted">{project.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-white/[0.025] px-3 py-1 text-[11.5px] text-fg/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-7 flex flex-col gap-2.5">
                      {project.explores.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-[13px] text-fg/80">
                          <span className="grid size-4.5 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                            <Check className="size-3" strokeWidth={2.5} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6">
                      <span className="inline-flex items-center gap-2 text-[11.5px] text-faint">
                        <MousePointer2 className="size-3.5 text-accent" />
                        Interactive preview
                      </span>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline group ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg/85 transition-colors hover:text-accent"
                      >
                        <GitHubIcon className="size-3.5" />
                        View source on GitHub
                        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>

                  <div
                    className={cx(
                      'relative min-h-[420px] overflow-hidden border-t border-line bg-bg/60 sm:min-h-[480px] lg:min-h-[540px] lg:border-t-0',
                      project.reverse ? 'lg:border-r' : 'lg:border-l',
                    )}
                  >
                    {project.demo === 'split' ? <SplitDemo /> : <EngineDemo />}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

const members = [
  { name: 'You', initials: 'AK', tone: 'bg-accent/15 text-accent' },
  { name: 'Aarav', initials: 'AR', tone: 'bg-accent-2/15 text-accent-2' },
  { name: 'Mira', initials: 'MI', tone: 'bg-sky-400/15 text-sky-300' },
  { name: 'Dev', initials: 'DV', tone: 'bg-rose-400/15 text-rose-300' },
]

function SplitDemo() {
  const [settled, setSettled] = useState(false)

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden p-6 sm:p-10">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />
      <div
        aria-hidden
        className="absolute -right-20 top-4 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.15),transparent)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-16 -left-16 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.12),transparent)] blur-2xl"
      />

      <span className="depth absolute left-5 top-5 hidden items-center gap-2 rounded-full glass px-3 py-1.5 font-mono text-[10px] text-muted sm:inline-flex">
        <span className="size-1.5 rounded-full bg-accent" />
        POST /groups
      </span>
      <span className="depth absolute bottom-5 right-5 hidden items-center gap-2 rounded-full glass px-3 py-1.5 font-mono text-[10px] text-muted sm:inline-flex">
        balances.json
        <span className="size-1.5 rounded-full bg-accent-2" />
      </span>

      <motion.div
        whileHover={{ y: -5, rotate: -0.4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="depth relative w-full max-w-[320px] rounded-[28px] bg-surface-2 p-5 shadow-glow sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-[11px] bg-accent/12 text-accent">
              <Wallet className="size-[17px]" />
            </span>
            <div>
              <p className="text-[14px] font-semibold leading-tight">Goa trip</p>
              <p className="mt-0.5 text-[10.5px] text-faint">4 friends · 3 nights</p>
            </div>
          </div>
          <span className="rounded-full bg-white/[0.05] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            Group
          </span>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-faint">Total spend</p>
          <div className="mt-1 flex items-end gap-2">
            <p className="text-[38px] font-semibold leading-none tracking-[-0.045em]">₹4,800</p>
            <span className="pb-1 font-mono text-[10.5px] text-muted">₹1,200 each</span>
          </div>
        </div>

        <div className="mt-5">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-accent"
              animate={{ width: settled ? '100%' : '25%' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] text-faint">
            <span>{settled ? 'All settled' : '1 of 4 paid'}</span>
            <span>{settled ? '100%' : '25%'}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          {members.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-2.5 rounded-[13px] border border-line bg-bg/40 px-2.5 py-2"
            >
              <span className={cx('grid size-7 shrink-0 place-items-center rounded-full text-[9.5px] font-semibold', member.tone)}>
                {member.initials}
              </span>
              <span className="text-[11.5px] font-medium text-fg/90">{member.name}</span>
              <span className="ml-auto font-mono text-[10.5px] text-muted">₹1,200</span>
              <span className="w-9 text-right">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={settled ? 'paid' : 'due'}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className={cx(
                      'inline-flex rounded-full px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em]',
                      settled ? 'bg-accent/12 text-accent' : 'bg-white/[0.05] text-faint',
                    )}
                  >
                    {settled ? 'Paid' : 'Due'}
                  </motion.span>
                </AnimatePresence>
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSettled((value) => !value)}
          className={cx(
            'mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full text-[12.5px] font-semibold transition-colors',
            settled
              ? 'depth relative bg-white/[0.05] text-fg hover:bg-white/[0.09]'
              : 'bg-accent text-ink hover:bg-[#d8ff7a]',
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={settled ? 'reset' : 'settle'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              {settled ? <RotateCcw className="size-3.5" /> : <Users className="size-3.5" />}
              {settled ? 'Reset demo' : 'Settle up'}
            </motion.span>
          </AnimatePresence>
        </button>
        <p className="sr-only" aria-live="polite">
          {settled ? 'All four members are marked paid.' : 'One of four members is marked paid.'}
        </p>
      </motion.div>
    </div>
  )
}

function EngineDemo() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView = useInView(wrapRef, { amount: 0.15 })
  const [running, setRunning] = useState(true)
  const [resetKey, setResetKey] = useState(0)
  const [fps, setFps] = useState(60)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 1
    let height = 1
    let raf = 0
    let last = performance.now()
    let frames = 0
    let fpsAt = last

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(wrap)

    const player = { x: width * 0.36, y: height * 0.46, vx: 1.45, vy: 1.05 }
    const trail: Array<{ x: number; y: number }> = []

    const draw = (now: number, advance: boolean) => {
      const delta = advance ? Math.min((now - last) / 16.667, 2) : 0
      last = now

      if (advance) {
        player.x += player.vx * delta
        player.y += player.vy * delta
        const pad = 28
        if (player.x < pad) {
          player.x = pad
          player.vx = Math.abs(player.vx)
        }
        if (player.x > width - pad) {
          player.x = width - pad
          player.vx = -Math.abs(player.vx)
        }
        if (player.y < pad) {
          player.y = pad
          player.vy = Math.abs(player.vy)
        }
        if (player.y > height - pad) {
          player.y = height - pad
          player.vy = -Math.abs(player.vy)
        }
        trail.push({ x: player.x, y: player.y })
        if (trail.length > 20) trail.shift()
      }

      ctx.clearRect(0, 0, width, height)
      const background = ctx.createLinearGradient(0, 0, width, height)
      background.addColorStop(0, '#0a0f0c')
      background.addColorStop(1, '#101812')
      ctx.fillStyle = background
      ctx.fillRect(0, 0, width, height)

      const gap = 32
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(236,255,220,0.065)'
      ctx.beginPath()
      for (let x = gap; x < width; x += gap) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
      }
      for (let y = gap; y < height; y += gap) {
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
      }
      ctx.stroke()

      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(width, height) * 0.22
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 2.4)
      glow.addColorStop(0, 'rgba(201,247,90,0.15)')
      glow.addColorStop(1, 'rgba(201,247,90,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(201,247,90,0.2)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(cx, cy, radius, radius * 0.42, 0, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255,178,122,0.18)'
      ctx.stroke()

      const time = now / 1000
      for (let i = 0; i < 5; i += 1) {
        const angle = time * 0.45 + (i * Math.PI * 2) / 5
        const x = cx + Math.cos(angle) * radius
        const y = cy + Math.sin(angle) * radius * 0.42
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(angle)
        ctx.fillStyle = i % 2 === 0 ? '#c9f75a' : '#ffb27a'
        ctx.globalAlpha = 0.85
        ctx.fillRect(-4, -4, 8, 8)
        ctx.restore()
      }
      ctx.globalAlpha = 1

      trail.forEach((point, index) => {
        ctx.fillStyle = `rgba(201,247,90,${(index / trail.length) * 0.2})`
        ctx.fillRect(point.x - 5, point.y - 5, 10, 10)
      })

      ctx.save()
      ctx.translate(player.x, player.y)
      ctx.rotate(time * 0.9)
      ctx.shadowColor = '#c9f75a'
      ctx.shadowBlur = 26
      ctx.fillStyle = '#c9f75a'
      ctx.fillRect(-9, -9, 18, 18)
      ctx.restore()

      if (!advance) {
        ctx.fillStyle = 'rgba(242,240,232,0.55)'
        ctx.font = '11px "JetBrains Mono", monospace'
        ctx.fillText('PAUSED', 20, height - 20)
      }
    }

    const loop = (now: number) => {
      draw(now, true)
      frames += 1
      if (now - fpsAt >= 500) {
        setFps(Math.round((frames * 1000) / (now - fpsAt)))
        frames = 0
        fpsAt = now
      }
      raf = requestAnimationFrame(loop)
    }

    if (running && inView) {
      last = performance.now()
      fpsAt = last
      raf = requestAnimationFrame(loop)
    } else {
      draw(performance.now(), false)
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [running, inView, resetKey])

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive canvas demo of a simple game loop with a moving glowing square and orbiting shapes"
        className="absolute inset-0 size-full"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-bg/10" />

      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
        <span className="depth relative inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-fg/80">
          <span className="size-1.5 rounded-full bg-accent" />
          raylib / viewport
        </span>
        <span className="depth relative rounded-full glass px-3 py-1.5 font-mono text-[9.5px] text-accent">{fps} FPS</span>
      </div>

      <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3 sm:inset-x-6 sm:bottom-6">
        <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-faint">
          <span className="text-fg/70">2D physics loop</span>
          <span className="mx-2 text-line-strong">/</span>
          live canvas
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((value) => !value)}
            aria-label={running ? 'Pause animation' : 'Play animation'}
            className="depth relative grid size-9 place-items-center rounded-full glass text-fg transition-colors hover:[--depth-edge:rgb(201_247_90/0.4)]"
          >
            {running ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setResetKey((value) => value + 1)}
            aria-label="Reset animation"
            className="depth relative grid size-9 place-items-center rounded-full glass text-fg transition-colors hover:[--depth-edge:rgb(201_247_90/0.4)]"
          >
            <RotateCcw className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
