import { CheckCircle2, Landmark, LayoutTemplate, Plug, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { about } from '../data/profile'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

const icons: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  landmark: Landmark,
  plug: Plug,
  sparkles: Sparkles,
}

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title={about.heading} />
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="mb-6 text-lg leading-relaxed text-fg-muted">{p}</p>
            </Reveal>
          ))}
          <ul className="mt-8 space-y-4">
            {about.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={0.1 + i * 0.06} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-400/80" aria-hidden="true" />
                <span className="text-fg">{h}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.capabilities.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <Reveal key={c.title} delay={i * 0.08} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-accent/25 to-transparent text-fg">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-medium text-fg">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{c.body}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
