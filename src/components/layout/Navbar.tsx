import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Pause, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { clinic, navLinks } from '../../data/clinic'
import { useActiveSection } from '../../hooks/useActiveSection'
import { setMotionPaused, usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Logo } from '../ui/Logo'

const ease = [0.22, 1, 0.36, 1] as const

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const paused = usePrefersReducedMotion()

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 40
    setScrolled((current) => (current === next ? current : next))
  })

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <motion.header
      className="fixed top-0 right-0 left-0 z-40"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
    >
      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? 'border-white/5 bg-coal/90 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md'
            : 'border-white/15 bg-transparent'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 transition-all duration-500 md:px-10 ${
            scrolled ? 'h-[70px]' : 'h-[84px]'
          }`}
        >
          <a href="#inicio" aria-label={`${clinic.name} — voltar ao início`}>
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Seções">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative px-3.5 py-2 whitespace-nowrap font-ui text-[0.72rem] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  active === link.id ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {link.label}
                {active === link.id ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute right-3.5 -bottom-0.5 left-3.5 h-px bg-violet-soft"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused(!paused)}
              aria-pressed={paused}
              title={paused ? 'Retomar animações' : 'Pausar animações'}
              className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span className="sr-only">{paused ? 'Retomar animações' : 'Pausar animações'}</span>
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
            <Link to="/conversa" className="btn btn-violet hidden px-5 py-3 sm:inline-flex">
              Agende agora
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center text-white lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              key="menu"
              className="fixed inset-0 z-[90] bg-night lg:hidden"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={{ clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.55, ease }}
            >
              <div className="flex h-[84px] items-center justify-between border-b border-white/10 px-5">
                <Logo />
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center text-white"
                  onClick={() => setOpen(false)}
                >
                  <span className="sr-only">Fechar menu</span>
                  <X size={22} />
                </button>
              </div>
              <nav
                id="menu-mobile"
                className="flex h-[calc(100svh-84px)] flex-col justify-between overflow-y-auto px-5 pt-6 pb-10"
                aria-label="Seções"
              >
                <ul>
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + 0.06 * index, duration: 0.6, ease }}
                    >
                      <a
                        href={`#${link.id}`}
                        className="block border-b border-white/10 py-4 font-serif text-3xl text-white transition-colors hover:text-violet-soft"
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link to="/conversa" className="btn btn-violet w-full" onClick={() => setOpen(false)}>
                    Agende agora
                  </Link>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{clinic.disclaimer}</p>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </motion.header>
  )
}
