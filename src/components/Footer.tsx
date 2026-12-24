import { Mail, MapPin } from 'lucide-react'
import { nav, profile, socials } from '../data/profile'
import { SocialIcon, SocialIcons } from './SocialIcons'

export function Footer() {
  const year = new Date().getFullYear()
  const extra = socials.filter((s) => s.key === 'instagram' || s.key === 'tiktok')
  return (
    <footer className="border-t border-line pb-10 pt-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-gradient-to-br from-accent to-accent-dark font-display text-sm font-bold text-fg shadow-glow">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-fg">{profile.name}</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fg-muted">{profile.pitch}</p>
            <SocialIcons className="mt-6" />
          </div>

          <div>
            <h3 className="eyebrow">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Get in touch</h3>
            <ul className="mt-5 space-y-3 text-sm text-fg-muted">
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                  <Mail size={15} aria-hidden="true" /> {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin size={15} aria-hidden="true" /> {profile.location}
              </li>
              {extra.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-fg"
                  >
                    <SocialIcon name={s.key} size={15} /> {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rule mt-14" />
        <div className="mt-6 flex flex-col gap-2 text-xs text-fg-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
