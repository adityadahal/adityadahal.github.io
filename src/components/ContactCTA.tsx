import { Download, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile, socials } from '../data/profile'
import { Reveal } from './Reveal'
import { SocialIcons } from './SocialIcons'

export function ContactCTA() {
  const linkedin = socials.find((s) => s.key === 'linkedin')!
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <Reveal className="card relative isolate overflow-hidden px-6 py-16 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="bg-aurora absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 animate-aurora-shift rounded-full opacity-50 blur-[120px]" />
          </div>
          <span className="chip">
            <MapPin size={13} aria-hidden="true" /> Based in {profile.location}
          </span>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-medium tracking-tight text-fg md:text-5xl">
            Have something worth building?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
            Whether it's a role, a project, or an idea you want to bring to life on the web — I'd love to hear
            about it. My inbox is always open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block font-mono text-sm text-accent-cyan underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${profile.email}`} className="btn-accent">
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Linkedin size={18} aria-hidden="true" /> Connect on LinkedIn
            </a>
            <a href={profile.resume} download="Aditya-Kishor-Dahal-Resume.pdf" className="btn-ghost">
              <Download size={18} aria-hidden="true" /> Download CV
            </a>
          </div>
          <SocialIcons className="mt-10 justify-center" />
        </Reveal>
      </div>
    </section>
  )
}
