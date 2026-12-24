import { Focus, ShieldCheck, Users } from 'lucide-react'

import { Container } from '../components/Container'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { principles, stats } from '../portfolio'

function PrincipleIcon({ name }: { name: string }) {
  if (name === 'focus') return <Focus className="size-[18px]" />
  if (name === 'shield') return <ShieldCheck className="size-[18px]" />
  return <Users className="size-[18px]" />
}

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-20%] top-[20%] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.06),transparent)] blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel index="01">About</SectionLabel>
            <h2 className="mt-5 text-balance text-[clamp(2.5rem,4.7vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              Curious by nature.
              <br />
              <span className="font-serif font-normal italic text-accent">Careful</span> by practice.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-pretty text-[19px] leading-relaxed text-fg/90 sm:text-[22px]">
              I’m Abhipriyo Kabi, a Computer Engineering graduate from Bengaluru who enjoys the space where technology
              meets people.
            </p>
            <p className="mt-5 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              At NVIDIA, I work in quality assurance, building on hands-on experience with autonomous vehicle data
              labeling and process operations. Earlier, I contributed to cybersecurity IT/OT development as an intern
              and served as Secretary of my college Alumni Club.
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[16.5px]">
              I’m deepening my skills in Python, AI and software development — and I like work where accuracy, ownership
              and clear communication matter.
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-9 border-y border-line py-9 sm:py-11 md:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <div className="flex flex-col">
                <dd className="order-1 text-[38px] font-semibold leading-none tracking-[-0.045em] sm:text-[48px]">
                  <CountUp value={stat.value} decimals={stat.decimals} />
                </dd>
                <dt className="order-2 mt-3 text-[12.5px] leading-snug text-muted sm:text-[13.5px]">{stat.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 0.08} className="h-full">
              <article className="depth relative flex h-full flex-col rounded-card bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow hover:[--depth-edge:rgb(201_247_90/0.28)] sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-[14px] bg-white/[0.045] text-accent">
                    <PrincipleIcon name={principle.icon} />
                  </span>
                  <span className="font-mono text-[11px] text-faint">0{index + 1}</span>
                </div>
                <h3 className="mt-7 text-[18px] font-semibold tracking-tight">{principle.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
