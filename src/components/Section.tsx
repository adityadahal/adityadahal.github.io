import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  sub?: string
  action?: ReactNode
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, sub, action, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`mb-14 flex flex-col gap-6 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        <span className="eyebrow">
          <span className="h-px w-6 bg-fg-faint/60" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-fg md:text-5xl">
          {title}
        </h2>
        {sub && <p className="mt-4 text-lg leading-relaxed text-fg-muted">{sub}</p>}
      </div>
      {action}
    </Reveal>
  )
}
