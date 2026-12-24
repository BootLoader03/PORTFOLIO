import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase, GraduationCap, MapPin, Users } from 'lucide-react'
import { useRef } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { cx } from '../lib/cx'
import { education, journey } from '../portfolio'

export function Journey() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 72%', 'end 66%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 })

  return (
    <section id="journey" className="relative scroll-mt-24 border-t border-line py-28 sm:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel index="02">Journey</SectionLabel>
              <h2 className="mt-5 text-balance text-[clamp(2.5rem,4.7vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                A path built on
                <br />
                <span className="font-serif font-normal italic text-accent">curiosity</span> and ownership.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
                From campus communities to quality assurance at NVIDIA — each step added a new lens on how technology
                gets built and trusted.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <aside className="depth relative mt-9 overflow-hidden rounded-card bg-surface p-6 sm:p-7">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.14),transparent)] blur-2xl"
                />
                <div className="relative flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-[13px] bg-accent/12 text-accent">
                    <GraduationCap className="size-[18px]" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Education</span>
                </div>
                <h3 className="relative mt-6 text-[20px] font-semibold leading-snug tracking-tight">{education.degree}</h3>
                <p className="relative mt-1.5 text-[14px] text-muted">{education.school}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-fg/80">
                    {education.period}
                  </span>
                  <span className="rounded-full bg-accent/12 px-3 py-1 font-mono text-[11px] text-accent">{education.grade}</span>
                </div>
                <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
                  <span className="text-[13px] text-muted">{education.school2}</span>
                  <span className="font-mono text-[11px] text-faint">{education.grade2}</span>
                </div>
              </aside>
            </Reveal>
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-10">
            <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <motion.div
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent"
              style={{ scaleY }}
            />

            {journey.map((item, index) => (
              <Reveal key={`${item.company}-${item.role}`} delay={index * 0.03}>
                <article className={cx('relative', index === journey.length - 1 ? 'pb-0' : 'pb-9')}>
                  <span
                    aria-hidden
                    className={cx(
                      'absolute -left-8 top-7 grid size-4 place-items-center rounded-full border-2 border-bg sm:-left-10',
                      item.current ? 'bg-accent/25' : 'bg-surface-2',
                    )}
                  >
                    {item.current && <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-30" />}
                    <span
                      className={cx(
                        'relative size-1.5 rounded-full',
                        item.current ? 'bg-accent shadow-[0_0_12px_#c9f75a]' : 'bg-faint',
                      )}
                    />
                  </span>

                  <div
                    className={cx(
                      'depth relative rounded-card bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow sm:p-7',
                      item.current
                        ? '[--depth-edge:rgb(201_247_90/0.34)] hover:[--depth-edge:rgb(201_247_90/0.48)]'
                        : 'hover:[--depth-edge:rgb(201_247_90/0.24)]',
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="grid size-7 place-items-center rounded-[9px] bg-white/[0.045] text-accent">
                        {item.kind === 'work' ? <Briefcase className="size-3.5" /> : <Users className="size-3.5" />}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{item.company}</span>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-accent">
                          <span className="size-1.5 rounded-full bg-accent" />
                          Current
                        </span>
                      )}
                      <span className="ml-auto font-mono text-[10.5px] text-faint">{item.period}</span>
                    </div>

                    <h3 className="mt-4 text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[26px]">{item.role}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-faint">
                      <MapPin className="size-3.5" />
                      {item.location}
                    </p>
                    <p className="mt-4 text-pretty text-[14.5px] leading-relaxed text-muted">{item.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-white/[0.025] px-3 py-1 text-[11.5px] text-fg/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
