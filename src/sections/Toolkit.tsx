import { AnimatePresence, motion } from 'motion/react'
import { BadgeCheck, Code2, Sparkles, Users } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { cx } from '../lib/cx'
import { toolkit } from '../portfolio'

function GroupIcon({ icon, className }: { icon: string; className?: string }) {
  if (icon === 'quality') return <BadgeCheck className={className} />
  if (icon === 'code') return <Code2 className={className} />
  return <Users className={className} />
}

export function Toolkit() {
  const [activeKey, setActiveKey] = useState(toolkit[0].key)
  const active = toolkit.find((group) => group.key === activeKey) ?? toolkit[0]

  return (
    <section id="toolkit" className="relative scroll-mt-24 overflow-hidden border-t border-line py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-18%] top-[10%] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.06),transparent)] blur-3xl"
      />
      <Container className="relative">
        <Reveal className="max-w-2xl">
          <SectionLabel index="04">Toolkit</SectionLabel>
          <h2 className="mt-5 text-balance text-[clamp(2.5rem,4.8vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            The toolkit behind
            <br />
            the <span className="font-serif font-normal italic text-accent">work.</span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
            Three sides of the same approach: get the details right, keep building, and bring people along.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.84fr_1.16fr]">
          <Reveal>
            <div className="depth relative flex h-fit flex-col gap-1 rounded-card bg-surface p-2">
              {toolkit.map((group) => {
                const isActive = group.key === active.key
                return (
                  <button
                    key={group.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveKey(group.key)}
                    className="relative w-full rounded-[18px] px-5 py-5 text-left transition-colors duration-300"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="toolkit-active"
                        className="absolute inset-0 rounded-[18px] bg-accent shadow-[0_18px_45px_-22px_rgb(201_247_90/0.8)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative flex items-center gap-3">
                      <span className={cx('font-mono text-[10px]', isActive ? 'text-ink/55' : 'text-faint')}>{group.index}</span>
                      <span className={cx('text-[17px] font-semibold tracking-tight', isActive ? 'text-ink' : 'text-fg/90')}>
                        {group.title}
                      </span>
                      <GroupIcon
                        icon={group.icon}
                        className={cx('ml-auto size-[18px] transition-colors', isActive ? 'text-ink' : 'text-muted')}
                      />
                    </span>
                    <span
                      className={cx(
                        'relative mt-1.5 block text-[12.5px] leading-snug transition-colors',
                        isActive ? 'text-ink/70' : 'text-muted',
                      )}
                    >
                      {group.tagline}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative min-h-[430px] overflow-hidden rounded-card bg-surface p-7 sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.12),transparent)] blur-2xl"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-12 right-3 select-none font-serif text-[230px] italic leading-none text-stroke opacity-20"
              >
                {active.index}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-accent">
                      {active.index} / 0{toolkit.length}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-faint">
                      <Sparkles className="size-3 text-accent" />
                      Always learning
                    </span>
                  </div>

                  <h3 className="mt-8 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1] tracking-[-0.04em]">
                    {active.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16px]">
                    {active.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {active.skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + index * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="depth relative cursor-default rounded-full bg-white/[0.045] px-4 py-2.5 text-[13px] font-medium text-fg/90 transition-colors duration-300 hover:bg-accent hover:text-ink"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-auto pt-10">
                    <div className="flex items-center gap-3 border-t border-line pt-6">
                      <span aria-hidden className="h-1 w-12 rounded-full bg-accent" />
                      <span className="text-[12px] text-faint">A mix of practice, curiosity and people.</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
