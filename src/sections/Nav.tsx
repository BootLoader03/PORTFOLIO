import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Bot, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { BrandMark } from '../components/BrandMark'
import { LinkedInIcon } from '../components/LinkedInIcon'
import { Magnetic } from '../components/Magnetic'
import { cx } from '../lib/cx'
import { navLinks, profile } from '../portfolio'

const menuLinks = [...navLinks, { label: 'Contact', href: '#contact' }]

export function Nav({ onTalk }: { onTalk: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => ({ id: link.href.slice(1), element: document.getElementById(link.href.slice(1)) }))
      .filter((item): item is { id: string; element: HTMLElement } => item.element !== null)
    const onScroll = () => {
      const probe = window.innerHeight * 0.35
      let current = ''
      for (const item of sections) {
        const rect = item.element.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          current = item.id
          break
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-2 to-accent"
        style={{ scaleX }}
      />

      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
        <motion.nav
          initial={{ y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={cx(
            'relative flex h-16 w-full max-w-[1160px] items-center justify-between rounded-[22px] px-3 pl-4 transition-[background-color,box-shadow] duration-500',
            scrolled || open
              ? 'depth bg-bg/75 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.9)] backdrop-blur-xl'
              : 'bg-transparent',
          )}
        >
          <a href="#top" aria-label={`${profile.name} — back to top`} className="group flex items-center gap-3">
            <BrandMark className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
            <span className="text-[15px] font-semibold tracking-tight text-fg">
              Abhipriyo <span className="text-muted">Kabi</span>
            </span>
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cx(
                      'relative inline-flex h-9 items-center rounded-full px-4 text-[13.5px] transition-colors duration-300',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-white/[0.07]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden items-center gap-1 lg:flex">
              <a
                href="#contact"
                className="inline-flex h-10 items-center rounded-full px-4 text-[13.5px] text-muted transition-colors hover:text-fg"
              >
                Contact
              </a>
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={onTalk}
                  className="group inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-[#d8ff7a]"
                >
                  Talk to me
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
            </div>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="depth relative grid size-10 place-items-center rounded-full bg-white/[0.04] text-fg transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="size-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="size-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg/95 px-6 pb-8 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 top-10 size-[340px] rounded-full bg-[radial-gradient(closest-side,rgb(201_247_90/0.14),transparent)] blur-3xl" />
              <div className="grid-lines absolute inset-0" />
            </div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } } }}
              className="relative flex flex-col"
            >
              {menuLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="border-b border-line"
                >
                  <a href={link.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="font-mono text-[11px] text-accent">0{index + 1}</span>
                    <span className="text-[34px] font-semibold leading-none tracking-[-0.04em] text-fg">{link.label}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className="relative mt-auto pt-10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-faint">Based in Bengaluru, India</p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onTalk()
                }}
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-ink"
              >
                <Bot className="size-4" />
                Talk to me
                <ArrowUpRight className="size-4" />
              </button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="depth relative mt-2.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full glass px-6 text-[15px] font-medium text-fg"
              >
                <LinkedInIcon className="size-4 text-accent" />
                Connect on LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
