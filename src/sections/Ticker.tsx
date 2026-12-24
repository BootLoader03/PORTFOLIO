import { Sparkles } from 'lucide-react'

import { tickerItems } from '../portfolio'

export function Ticker() {
  const group = (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
      {tickerItems.map((item) => (
        <span
          key={item}
          className="flex shrink-0 items-center gap-8 text-[12px] font-bold uppercase tracking-[0.16em] text-ink sm:gap-10 sm:text-[13px]"
        >
          {item}
          <Sparkles className="size-3.5 fill-ink sm:size-4" strokeWidth={1.5} />
        </span>
      ))}
    </div>
  )

  return (
    <section aria-hidden className="relative z-10 overflow-hidden border-y border-ink/10 bg-accent py-4">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {group}
        {group}
      </div>
    </section>
  )
}
