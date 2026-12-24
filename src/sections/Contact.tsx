import { motion } from 'motion/react'
import { ArrowUpRight, Bot, Mail, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Container } from '../components/Container'
import { GitHubIcon } from '../components/GitHubIcon'
import { LinkedInIcon } from '../components/LinkedInIcon'
import { Magnetic } from '../components/Magnetic'
import { Reveal } from '../components/Reveal'
import { contact, profile } from '../portfolio'

// Icon links: each icon opens the matching contact page or app.
const channels = [
  { label: 'Email Abhi', icon: Mail, href: `mailto:${profile.email}`, external: false },
  { label: 'Call Abhi', icon: Phone, href: profile.phoneHref, external: false },
  { label: 'Message Abhi on WhatsApp', icon: MessageCircle, href: profile.whatsapp, external: true },
  { label: 'Abhi on GitHub', icon: GitHubIcon, href: profile.github, external: true },
  { label: 'Abhi on LinkedIn', icon: LinkedInIcon, href: profile.linkedin, external: true },
]

export function Contact({ onTalk }: { onTalk: () => void }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date()),
      )
    }
    update()
    const interval = window.setInterval(update, 30_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[36px] bg-surface px-6 py-20 shadow-glow sm:px-12 sm:py-24">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-[10%] top-[-30%] h-[70vh] w-[65vw] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.18),transparent)] blur-3xl" />
              <div className="absolute bottom-[-35%] right-[-10%] h-[70vh] w-[60vw] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(255_178_122/0.15),transparent)] blur-3xl" />
              <div className="grid-lines absolute inset-0" />
              <div className="noise absolute inset-0" />
            </div>

            <Sparkles
              aria-hidden
              className="absolute left-8 top-8 hidden size-6 animate-spin-slower text-accent/50 lg:block"
            />
            <Sparkles
              aria-hidden
              className="absolute bottom-8 right-8 hidden size-5 animate-spin-reverse text-accent-2/45 lg:block"
            />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="depth relative inline-flex items-center gap-2 rounded-full glass px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                {contact.eyebrow}
              </span>

              <h2 className="mt-7 text-balance text-[clamp(2.7rem,6.4vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
                {contact.title}
                <br className="hidden sm:block" />{' '}
                <span className="font-serif font-normal italic text-accent">{contact.accent}</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
                {contact.description}
              </p>

              <div className="mt-9 flex justify-center">
                <Magnetic strength={0.18} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onTalk}
                    className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-[15px] font-semibold text-ink shadow-[0_18px_45px_-18px_rgb(201_247_90/0.7)] transition-colors hover:bg-[#d8ff7a] sm:w-auto"
                  >
                    <Bot className="size-4" />
                    {contact.primary}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </Magnetic>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {channels.map((channel) => {
                  const Icon = channel.icon
                  return (
                    <motion.a
                      key={channel.label}
                      href={channel.href}
                      aria-label={channel.label}
                      title={channel.label}
                      {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      className="depth relative grid size-14 place-items-center rounded-[18px] glass text-fg/85 transition-colors duration-300 hover:bg-accent hover:text-ink hover:[--depth-edge:rgb(201_247_90/0.5)] sm:size-16"
                    >
                      <Icon className="size-[21px]" />
                    </motion.a>
                  )
                })}
              </div>
            </div>

            <div className="relative mx-auto mt-9 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-accent" />
                {profile.location}
              </span>
              <span aria-hidden className="hidden size-1 rounded-full bg-line-strong sm:block" />
              <span>{time ? `${time} IST` : 'IST · UTC+5:30'}</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
