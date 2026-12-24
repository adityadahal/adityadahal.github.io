import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../data/profile'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = ids[ids.length - 1]
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])
  return active
}

const ids = nav.map((n) => n.id)

export function Header() {
  const active = useActiveSection(ids)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-3 mt-3 flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 md:mx-auto md:mt-4 md:px-5 ${
          scrolled || open
            ? 'border-line bg-bg/75 shadow-glow backdrop-blur-xl'
            : 'border-transparent'
        }`}
      >
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-gradient-to-br from-accent to-accent-dark font-display text-sm font-bold text-fg shadow-glow">
            {profile.initials}
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight text-fg sm:block">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download="Aditya-Kishor-Dahal-Resume.pdf"
            className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-sm text-fg transition-colors hover:bg-white/[0.08] sm:inline-flex"
          >
            <Download size={15} aria-hidden="true" />
            Download CV
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.04] text-fg lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-3 mt-2 rounded-3xl border border-line bg-bg/95 p-3 shadow-glow backdrop-blur-xl lg:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-base ${
                  active === item.id ? 'bg-white/[0.06] text-fg' : 'text-fg-muted'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.resume}
              download="Aditya-Kishor-Dahal-Resume.pdf"
              className="mt-2 flex items-center gap-2 rounded-2xl border border-line px-4 py-3 text-base text-fg"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
