import { stats } from '../data/profile'
import { CountUp } from './CountUp'
import { Reveal } from './Reveal'

export function Stats() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <Reveal className="card grid grid-cols-2 divide-line overflow-hidden md:grid-cols-4 md:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-6 py-8 text-center md:py-10">
            <div className="font-display text-4xl font-medium tracking-tight text-fg md:text-5xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm text-fg-muted">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </div>
  )
}
