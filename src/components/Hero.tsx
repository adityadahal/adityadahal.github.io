import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { Marquee } from './Marquee'
import { SocialIcons } from './SocialIcons'

const ease = [0.22, 1, 0.36, 1] as const

function RotatingRole() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2800)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          className="gradient-text-animated font-medium"
          initial={reduce ? false : { y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  })
  // Heading and pitch stay visible from the first paint (they are the LCP candidates);
  // they only slide in, so the largest paint is not held back by a fade.
  const rise = (delay: number) => ({
    initial: reduce ? false : { y: 16 },
    animate: { y: 0 },
    transition: { duration: 0.7, delay, ease },
  })

  return (
    <section id="home" className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden pb-12 pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="bg-aurora absolute -top-48 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 animate-aurora-shift rounded-full opacity-60 blur-[150px]" />
        <div className="absolute bottom-0 left-1/2 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent-dark/10 blur-[150px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.span className="chip mb-6" {...fade(0)}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.title} @ {profile.company}
          </motion.span>

          <motion.h1
            className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-fg md:text-6xl lg:text-7xl"
            {...rise(0.08)}
          >
            {profile.name}
          </motion.h1>

          <motion.div className="mt-4 font-display text-2xl font-medium text-fg md:text-3xl" {...fade(0.16)}>
            <RotatingRole />
          </motion.div>

          <motion.p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted" {...rise(0.24)}>
            {profile.pitch}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-4" {...fade(0.32)}>
            <a href="#work" className="btn-primary">
              View my work
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-accent">
              <Mail size={18} aria-hidden="true" />
              Email me
            </a>
            <a href={profile.resume} download="Aditya-Kishor-Dahal-Resume.pdf" className="btn-ghost">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </motion.div>

          <motion.div className="mt-10 flex flex-wrap items-center gap-6" {...fade(0.4)}>
            <SocialIcons />
            <span className="inline-flex items-center gap-2 text-sm text-fg-muted">
              <MapPin size={16} aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-dark/20 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-2 shadow-glow">
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.title} based in ${profile.location}`}
              width={1080}
              height={1350}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_30%]"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-bg/95 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-display text-base font-semibold text-fg">{profile.firstName}</p>
                <p className="text-xs text-fg-muted">{profile.title}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-mono text-xs text-fg">
                {profile.yearsLabel}
              </span>
            </div>
          </div>
          <div className="absolute -right-3 top-8 animate-float rounded-2xl border border-white/10 bg-bg/95 px-4 py-2.5 shadow-glow backdrop-blur-md md:-right-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-fg-faint">building</p>
            <p className="text-sm font-medium text-fg">delightful interfaces</p>
          </div>
        </motion.div>
      </div>

      <motion.div className="mt-16" {...fade(0.5)}>
        <Marquee />
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="mx-auto mt-8 grid h-10 w-10 place-items-center rounded-full text-fg-faint transition-colors hover:text-fg"
      >
        <ArrowDown size={18} className="motion-safe:animate-bounce" />
      </a>
    </section>
  )
}
