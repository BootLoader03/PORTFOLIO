import { cx } from '../lib/cx'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        'relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-accent text-ink shadow-[0_0_28px_-8px_rgb(201_247_90/0.65)]',
        className,
      )}
    >
      <span className="font-serif text-[19px] italic leading-none">AK</span>
    </span>
  )
}
