import {
  ArrowUpRight,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { useRef } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { certifications } from '../portfolio'

function CertIcon({ name }: { name: string }) {
  if (name === 'sparkles') return <Sparkles className="size-[18px]" />
  if (name === 'code') return <Code2 className="size-[18px]" />
  if (name === 'database') return <Database className="size-[18px]" />
  if (name === 'terminal') return <Terminal className="size-[18px]" />
  return <BrainCircuit className="size-[18px]" />
}

export function Credentials() {
  const carouselRef = useRef<HTMLDivElement>(null)

  function scroll(direction: number) {
    const carousel = carouselRef.current
    if (!carousel) return
    const card = carousel.querySelector<HTMLElement>('[data-cert-card]')
    const step = (card?.offsetWidth ?? 340) + 16
    carousel.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section id="credentials" className="relative scroll-mt-24 border-t border-line py-28 sm:py-36">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel index="05">Credentials</SectionLabel>
            <h2 className="mt-5 text-balance text-[clamp(2.5rem,4.8vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Proof of the
              <br />
              <span className="font-serif font-normal italic text-accent">learning.</span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              Five certifications across generative AI, software engineering, data science, Python and machine
              learning — each one links to the original issuer.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll(-1)}
                aria-label="Previous credentials"
                className="depth relative grid size-11 place-items-center rounded-full bg-surface text-fg transition-all duration-300 hover:bg-accent hover:text-ink"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                aria-label="Next credentials"
                className="depth relative grid size-11 place-items-center rounded-full bg-surface text-fg transition-all duration-300 hover:bg-accent hover:text-ink"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            ref={carouselRef}
            className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 pt-2 sm:mx-0 sm:px-0"
          >
            {certifications.map((cert) => (
              <article
                key={cert.title}
                data-cert-card
                className="depth relative flex min-h-[315px] w-[288px] shrink-0 snap-start flex-col overflow-hidden rounded-card bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow sm:w-[336px] sm:p-7"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full blur-2xl"
                  style={{ background: `radial-gradient(closest-side, ${cert.accent}26, transparent)` }}
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span
                    className="grid size-11 place-items-center rounded-[14px]"
                    style={{ color: cert.accent, backgroundColor: `${cert.accent}1a` }}
                  >
                    <CertIcon name={cert.icon} />
                  </span>
                  <span className="rounded-full border border-line bg-white/[0.025] px-3 py-1 font-mono text-[10px] text-muted">
                    {cert.year}
                  </span>
                </div>

                <h3 className="relative mt-6 text-[20px] font-semibold leading-snug tracking-[-0.025em] sm:text-[22px]">
                  {cert.title}
                </h3>
                <p className="relative mt-2 text-[13.5px] text-muted">{cert.issuer}</p>

                <div className="relative mt-auto pt-6">
                  {cert.credentialId && (
                    <p className="mb-4 break-all rounded-[11px] border border-line bg-bg/40 px-3 py-2 font-mono text-[9.5px] leading-relaxed text-faint">
                      ID · {cert.credentialId}
                    </p>
                  )}
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 border-t border-line pt-4 text-[13px] font-medium text-fg/90 transition-colors hover:text-accent"
                  >
                    Verify credential
                    <span className="grid size-8 place-items-center rounded-full bg-white/[0.05] transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
