import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { LongArrow } from '../ui/LongArrow'
import { navLinks, type NavLink } from '../../data/site'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(navLinks[0].label)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', onDesktop)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  const select = (link: NavLink) => {
    setActive(link.label)
    setOpen(false)
  }

  return (
    <header className="absolute inset-x-0 top-0 z-40 text-white">
      {/* Dim and blur the page behind the mobile menu */}
      <button
        type="button"
        aria-label="Close main menu"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-neutral-950/45 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div className="relative z-40 mx-auto max-w-5xl px-5 sm:px-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/25 py-4 sm:py-5">
          {/* Logo */}
          <Logo variant="light" onClick={() => setActive(navLinks[0].label)} />

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 text-sm font-medium lg:flex"
          >
            {navLinks.map((link) => {
              const isActive = active === link.label
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    isActive
                      ? 'font-semibold text-brand'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            onClick={() => setActive('Contact')}
            className="btn-fill hidden items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex"
          >
            <span>Request a Quote</span>
            <LongArrow className="btn-arrow h-3 w-7" />
          </a>

          {/* Mobile menu toggle */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close main menu' : 'Open main menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          >
            {open ? (
              <X className="h-6 w-6" strokeWidth={1.75} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          id="mobile-menu"
          aria-hidden={!open}
          inert={!open}
          className={`absolute inset-x-5 top-full z-50 mt-3 origin-top rounded-2xl border border-white/10 bg-neutral-900/95 p-4 shadow-xl backdrop-blur-md transition-all duration-300 motion-reduce:transition-none sm:inset-x-6 lg:hidden ${
            open
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = active === link.label
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => select(link)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-4 rounded-full px-4 py-3 text-[15px] transition-colors ${
                        isActive
                          ? 'bg-brand font-semibold text-white'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                      <span>{link.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <a
              href="#contact"
              onClick={() => select(navLinks[navLinks.length - 1])}
              className="btn-fill mt-4 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink"
            >
              <span>Request a Quote</span>
              <LongArrow className="btn-arrow h-3 w-7" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
