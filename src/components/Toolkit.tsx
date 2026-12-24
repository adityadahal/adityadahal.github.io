import { toolkit } from '../data/profile'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

export function Toolkit() {
  return (
    <Section id="toolkit">
      <SectionHeading
        eyebrow="Toolkit"
        title="The stack I reach for"
        sub="Tools I've used to ship production software for banks, clinics and pharmacies — and a few for fun."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {toolkit.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06} className="card p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-fg-faint">{g.group}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-sm text-fg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
