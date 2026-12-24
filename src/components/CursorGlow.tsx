import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect } from 'react'

// A soft lime glow that follows the pointer on desktop. It never blocks clicks.
export function CursorGlow() {
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 110, damping: 24, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 110, damping: 24, mass: 0.6 })

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[4] -ml-[280px] -mt-[280px] hidden size-[560px] rounded-full bg-[radial-gradient(circle,rgb(201_247_90/0.085),transparent_64%)] mix-blend-screen blur-2xl md:block"
      style={{ x: sx, y: sy }}
    />
  )
}
