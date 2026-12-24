import { ArrowUp, Mail, Phone } from 'lucide-react'

import { BrandMark } from '../components/BrandMark'
import { Container } from '../components/Container'
import { GitHubIcon } from '../components/GitHubIcon'
import { LinkedInIcon } from '../components/LinkedInIcon'
import { navLinks, profile } from '../portfolio'

export function Footer() {
  return (
    <footer className="border-t border-line pb-10 pt-12">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <BrandMark className="transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105" />
              <span className="text-[15px] font-semibold tracking-tight text-fg">Abhipriyo Kabi</span>
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-muted">
              Quality. Curiosity. Craft. Building reliable systems with real-world impact.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-5 md:items-end">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[13.5px]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted transition-colors hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-muted transition-colors hover:text-fg">
                  Contact
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Find me on</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="depth relative grid size-9 place-items-center rounded-full bg-surface text-muted transition-colors hover:bg-accent hover:text-ink"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="depth relative grid size-9 place-items-center rounded-full bg-surface text-muted transition-colors hover:bg-accent hover:text-ink"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="depth relative grid size-9 place-items-center rounded-full bg-surface text-muted transition-colors hover:bg-accent hover:text-ink"
              >
                <Mail className="size-4" />
              </a>
              <a
                href={profile.phoneHref}
                aria-label={`Call ${profile.phone}`}
                className="depth relative grid size-9 place-items-center rounded-full bg-surface text-muted transition-colors hover:bg-accent hover:text-ink"
              >
                <Phone className="size-4" />
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-faint">© {new Date().getFullYear()} Abhipriyo Kabi. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-faint sm:inline">
              Built with care in Bengaluru
            </span>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-[12.5px] text-muted transition-colors hover:text-accent"
            >
              Back to top
              <span className="grid size-8 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-ink">
                <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
