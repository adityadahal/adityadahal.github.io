import { Github, Instagram, Linkedin, Mail } from 'lucide-react'
import type { SocialKey } from '../data/profile'
import { socials } from '../data/profile'

function TikTok({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 3c.4 2.3 1.9 3.9 4.5 4.2v3.1c-1.7 0-3.2-.5-4.5-1.4v6.6A5.5 5.5 0 1 1 10.5 10v3.2a2.4 2.4 0 1 0 2.3 2.4V3H16Z" />
    </svg>
  )
}

export function SocialIcon({ name, size = 18 }: { name: SocialKey; size?: number }) {
  switch (name) {
    case 'github':
      return <Github size={size} aria-hidden="true" />
    case 'linkedin':
      return <Linkedin size={size} aria-hidden="true" />
    case 'instagram':
      return <Instagram size={size} aria-hidden="true" />
    case 'tiktok':
      return <TikTok size={size} />
    case 'email':
      return <Mail size={size} aria-hidden="true" />
  }
}

export function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.key}
          href={s.href}
          target={s.key === 'email' ? undefined : '_blank'}
          rel={s.key === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={s.label}
          title={`${s.label} · ${s.handle}`}
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white/[0.03] text-fg-muted transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-fg"
        >
          <SocialIcon name={s.key} />
        </a>
      ))}
    </div>
  )
}
