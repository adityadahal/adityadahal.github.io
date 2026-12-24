import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education, experience } from '../data/profile'
import { Reveal } from './Reveal'
import { Section, SectionHeading } from './Section'

function Dot({ current, icon: Icon }: { current?: boolean; icon: typeof Briefcase }) {
  return (
    <span className="absolute -left-[calc(1.5rem+1px)] top-7 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-white/10 bg-bg shadow-glow md:-left-[calc(2.5rem+1px)]">
      {current && (
        <span className="absolute inset-0 animate-pulse-ring rounded-full border border-emerald-400/50" aria-hidden="true" />
      )}
      <Icon size={18} className={current ? 'text-emerald-400' : 'text-fg-muted'} aria-hidden="true" />
    </span>
  )
}

export function Timeline() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Journey" title="Where I've made an impact" />
      <ol className="relative ml-6 space-y-8 border-l border-line pl-6 md:ml-10 md:pl-10">
        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 0.05} className="relative">
            <Dot current={job.current} icon={Briefcase} />
            <div className="card p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-fg">{job.role}</h3>
                  <p className="mt-1 text-fg">{job.company}</p>
                </div>
                {job.current && (
                  <span className="chip border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Current
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-faint">
                <span className="inline-flex items-center gap-2">
                  <Calendar size={14} aria-hidden="true" /> {job.start} — {job.end}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={14} aria-hidden="true" /> {job.location}
                </span>
              </div>
              <p className="mt-5 text-fg-muted">{job.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-faint" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal as="li" className="relative">
          <Dot icon={GraduationCap} />
          <div className="card p-6 md:p-8">
            <span className="eyebrow">Education</span>
            <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-fg">{education.degree}</h3>
            <p className="mt-1 text-fg">{education.school}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-faint">
              <span className="inline-flex items-center gap-2">
                <Calendar size={14} aria-hidden="true" /> {education.start} — {education.end}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" /> {education.location}
              </span>
            </div>
          </div>
        </Reveal>
      </ol>
    </Section>
  )
}
