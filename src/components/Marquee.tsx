import { marquee } from '../data/profile'

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="mask-fade-x relative overflow-hidden" aria-label="Technologies I work with">
      <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= marquee.length ? 'true' : undefined}
            className="whitespace-nowrap rounded-full border border-line bg-white/[0.03] px-4 py-2 font-mono text-sm text-fg-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
