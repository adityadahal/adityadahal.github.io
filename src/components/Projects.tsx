import { ArrowUpRight, Building2, Github } from 'lucide-react'
import type { Project } from '../data/profile'
import { projects } from '../data/profile'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="chip">{p.category}</span>
      <span className="font-mono text-xs text-fg-faint">{p.year}</span>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {p.code && (
        <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2 text-sm">
          <Github size={16} aria-hidden="true" /> Code
        </a>
      )}
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-accent px-5 py-2 text-sm">
          Visit live site <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {p.org && (
        <span className="inline-flex items-center gap-2 text-sm text-fg-faint">
          <Building2 size={15} aria-hidden="true" /> Built at {p.org}
        </span>
      )}
    </div>
  )
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <Reveal as="article" className="card group grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]">
      <a
        href={p.live}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden border-b border-line lg:border-b-0 lg:border-r"
        aria-label={`Open ${p.title}`}
      >
        <img
          src={p.image}
          alt={`${p.title} — a low-poly 3D micro-bus on a hill road with a jukebox player`}
          width={1200}
          height={750}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 chip border-white/15 bg-bg/70 text-fg backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live · dashain.live
        </span>
      </a>
      <div className="flex flex-col gap-5 p-7 md:p-9">
        <Meta p={p} />
        <div>
          <h3 className="font-display text-3xl font-medium tracking-tight text-fg">{p.title}</h3>
          <p className="mt-2 text-fg">{p.tagline}</p>
        </div>
        <p className="leading-relaxed text-fg-muted">{p.description}</p>
        <Tags items={p.stack} />
        <div className="mt-auto pt-2">
          <Links p={p} />
        </div>
      </div>
    </Reveal>
  )
}

function ProjectCard({ p, delay }: { p: Project; delay: number }) {
  return (
    <Reveal as="article" delay={delay} className="card flex flex-col gap-5 p-7">
      <Meta p={p} />
      <div>
        <h3 className="font-display text-2xl font-medium tracking-tight text-fg">{p.title}</h3>
        <p className="mt-1.5 text-sm text-fg">{p.tagline}</p>
      </div>
      <p className="text-sm leading-relaxed text-fg-muted">{p.description}</p>
      <Tags items={p.stack} />
      <div className="mt-auto pt-2">
        <Links p={p} />
      </div>
    </Reveal>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <Section id="work">
      <SectionHeading eyebrow="Selected work" title="Things I've built" />
      <div className="space-y-6">
        {featured.map((p) => (
          <FeaturedCard key={p.title} p={p} />
        ))}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <ProjectCard key={p.title} p={p} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </Section>
  )
}
