import { motion, useMotionValue, useSpring } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'

import { cx } from '../lib/cx'

// Pulls its child gently toward the pointer. Use it on primary buttons only.
export function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 })

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  function leave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div className={cx('inline-flex', className)} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.div>
  )
}
