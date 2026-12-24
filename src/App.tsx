import { AnimatePresence } from 'motion/react'
import { useState } from 'react'

import { AgentChat } from './components/AgentChat'
import { CursorGlow } from './components/CursorGlow'
import { Intro } from './components/Intro'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Credentials } from './sections/Credentials'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Journey } from './sections/Journey'
import { Nav } from './sections/Nav'
import { Ticker } from './sections/Ticker'
import { Toolkit } from './sections/Toolkit'
import { Work } from './sections/Work'

function skipIntro() {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  try {
    return window.sessionStorage.getItem('ak-intro-seen') === '1'
  } catch {
    return false
  }
}

export function App() {
  const [introDone, setIntroDone] = useState(skipIntro)
  const [agentOpen, setAgentOpen] = useState(false)
  const [agentAutoListen, setAgentAutoListen] = useState(false)

  function openAgent() {
    setAgentAutoListen(true)
    setAgentOpen(true)
  }

  function finishIntro() {
    try {
      window.sessionStorage.setItem('ak-intro-seen', '1')
    } catch {
      // The intro still closes if storage is blocked.
    }
    setIntroDone(true)
  }

  return (
    <>
      <CursorGlow />
      <AnimatePresence>{!introDone && <Intro onDone={finishIntro} />}</AnimatePresence>

      {introDone && (
        <div id="top">
          <Nav onTalk={openAgent} />
          <main>
            <Hero />
            <Ticker />
            <About />
            <Journey />
            <Work />
            <Toolkit />
            <Credentials />
            <Contact onTalk={openAgent} />
          </main>
          <Footer />
        </div>
      )}

      <AgentChat
        open={agentOpen}
        autoListen={agentAutoListen}
        onClose={() => {
          setAgentOpen(false)
          setAgentAutoListen(false)
        }}
      />
    </>
  )
}
