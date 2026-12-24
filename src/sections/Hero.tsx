import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react'
import type { PointerEvent } from 'react'

import { Container } from '../components/Container'
import { LinkedInIcon } from '../components/LinkedInIcon'
import { Magnetic } from '../components/Magnetic'
import { hero } from '../portfolio'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 20, mass: 0.7 })
  const sy = useSpring(my, { stiffness: 70, damping: 20, mass: 0.7 })

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9])
  const orbX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const orbY = useTransform(sy, [-0.5, 0.5], [-10, 10])
  const cardAX = useTransform(sx, [-0.5, 0.5], [-22, 22])
  const cardAY = useTransform(sy, [-0.5, 0.5], [-16, 16])
  const cardBX = useTransform(sx, [-0.5, 0.5], [18, -18])
  const cardBY = useTransform(sy, [-0.5, 0.5], [14, -14])
  const cardCX = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const cardCY = useTransform(sy, [-0.5, 0.5], [18, -18])
  const cardDX = useTransform(sx, [-0.5, 0.5], [16, -16])
  const cardDY = useTransform(sy, [-0.5, 0.5], [-14, 14])

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    mx.set((event.clientX - rect.left) / rect.width - 0.5)
    my.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function reset() {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      aria-label="Introduction"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="relative flex items-center overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40 lg:min-h-screen lg:pb-24 lg:pt-36"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[12%] top-[-18%] h-[70vh] w-[70vw] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.17),transparent)] blur-3xl" />
        <div className="absolute right-[-14%] top-[4%] h-[62vh] w-[56vw] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.14),transparent)] blur-3xl" />
        <div className="absolute bottom-[-24%] left-[28%] h-[55vh] w-[50vw] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(255_107_107/0.08),transparent)] blur-3xl" />
        <div className="grid-lines absolute inset-0" />
        <div className="noise absolute inset-0" />
        <div className="hero-vignette absolute inset-x-0 bottom-0 h-48" />
        <span className="absolute -right-6 top-[14%] hidden select-none font-serif text-[30rem] italic leading-none text-stroke opacity-25 xl:block">
          AK
        </span>
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease }}
              className="depth relative inline-flex h-9 items-center gap-2.5 rounded-full glass px-4 text-[12px] text-fg/85 sm:text-[13px]"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <Sparkles className="size-3.5 text-accent" />
              {hero.badge}
            </motion.div>

            <h1 className="mt-6 text-[clamp(3.15rem,8.2vw,6.05rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
              {hero.lines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '112%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.95, delay: 0.12 + index * 0.09, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block pr-2 font-serif font-normal italic text-accent"
                  initial={{ y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.12 + hero.lines.length * 0.09, ease }}
                >
                  {hero.accent}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48, ease }}
              className="mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.58, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic strength={0.2} className="w-full sm:w-auto">
                <a
                  href={hero.primary.href}
                  className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-ink shadow-[0_18px_45px_-18px_rgb(201_247_90/0.7)] transition-colors hover:bg-[#d8ff7a] sm:w-auto"
                >
                  {hero.primary.label}
                  <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <a
                href={hero.secondary.href}
                target="_blank"
                rel="noreferrer"
                className="group depth relative inline-flex h-13 items-center justify-center gap-2 rounded-full glass px-6 text-[15px] font-medium text-fg transition-colors hover:[--depth-edge:rgb(201_247_90/0.35)]"
              >
                <LinkedInIcon className="size-4 text-accent" />
                {hero.secondary.label}
                <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease }}
              className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3 sm:gap-6"
            >
              {hero.meta.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-faint">{item.label}</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-snug text-fg/90">{item.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="relative mx-auto mt-8 h-[440px] w-full max-w-[540px] sm:h-[540px] lg:mt-0"
            style={{ perspective: 1200 }}
          >
            <motion.div className="relative size-full" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 animate-spin-slower rounded-full border border-dashed border-line-strong sm:size-[420px]"
              >
                <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_#c9f75a]" />
              </div>
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 size-[270px] -translate-x-1/2 -translate-y-1/2 animate-spin-reverse rounded-full border border-line sm:size-[340px]"
              >
                <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_16px_#ffb27a]" />
              </div>

              <motion.div
                style={{ x: orbX, y: orbY }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  aria-hidden
                  className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.2),transparent)] blur-2xl"
                />
                <div className="depth relative grid size-[210px] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_25%,rgb(201_247_90/0.22),rgb(13_17_15/0.94)_58%)] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:size-[260px]">
                  <div className="text-center">
                    <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted sm:text-[10px]">Portfolio / 2026</p>
                    <p className="mt-1 font-serif text-[88px] italic leading-[0.9] text-fg sm:text-[112px]">AK</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-accent sm:text-[10px]">Abhipriyo Kabi</p>
                  </div>
                </div>
              </motion.div>

              <motion.div style={{ x: cardAX, y: cardAY }} className="absolute left-0 top-0 z-10 sm:left-2 sm:top-6">
                <div className="depth relative w-[162px] animate-float rounded-[20px] glass p-3.5 shadow-glow sm:w-[220px] sm:p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-accent/15 text-accent">
                      <Briefcase className="size-4" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:text-[10px]">Currently</span>
                  </div>
                  <p className="mt-3 text-[12.5px] font-semibold leading-tight sm:text-[14px]">IN QA at NVIDIA</p>
                  <p className="mt-1 text-[10px] text-muted sm:text-[11px]">Apr 2026 — Present</p>
                </div>
              </motion.div>

              <motion.div style={{ x: cardBX, y: cardBY }} className="absolute right-0 top-14 z-10 sm:top-20">
                <div className="depth relative w-[162px] animate-float-delayed rounded-[20px] glass p-3.5 shadow-glow sm:w-[220px] sm:p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-accent-2/15 text-accent-2">
                      <GraduationCap className="size-4" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:text-[10px]">Education</span>
                  </div>
                  <p className="mt-3 text-[12.5px] font-semibold leading-tight sm:text-[14px]">B.E. Computer Engineering</p>
                  <p className="mt-1 text-[10px] text-muted sm:text-[11px]">CGPA 8.01 · 2025</p>
                </div>
              </motion.div>

              <motion.div style={{ x: cardCX, y: cardCY }} className="absolute bottom-12 left-0 z-10 sm:bottom-16 sm:left-2">
                <div className="depth relative w-[162px] animate-float-delayed rounded-[20px] glass p-3.5 shadow-glow sm:w-[220px] sm:p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-white/[0.07] text-fg">
                      <MapPin className="size-4" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:text-[10px]">Based in</span>
                  </div>
                  <p className="mt-3 text-[12.5px] font-semibold leading-tight sm:text-[14px]">Bengaluru, India</p>
                  <p className="mt-1 text-[10px] text-muted sm:text-[11px]">12.97° N · 77.59° E</p>
                </div>
              </motion.div>

              <motion.div style={{ x: cardDX, y: cardDY }} className="absolute bottom-0 right-0 z-10 sm:bottom-4">
                <div className="depth relative w-[162px] animate-float rounded-[20px] glass p-3.5 shadow-glow sm:w-[220px] sm:p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-accent/15 text-accent">
                      <BadgeCheck className="size-4" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint sm:text-[10px]">Certifications</span>
                  </div>
                  <p className="mt-3 text-[12.5px] font-semibold leading-tight sm:text-[14px]">5 verified credentials</p>
                  <p className="mt-1 text-[10px] text-muted sm:text-[11px]">Oracle · HackerRank · more</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-faint">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line-strong">
          <span className="absolute inset-0 block animate-scroll-line bg-accent" />
        </span>
      </div>
    </section>
  )
}
