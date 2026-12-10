import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { clinic, heroSlides } from '../data/clinic'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const
const INTERVAL = 7000

export function Hero() {
  const paused = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const go = useCallback((step: number) => {
    setIndex((current) => (current + step + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (paused || hover) return
    const timer = window.setTimeout(() => go(1), INTERVAL)
    return () => window.clearTimeout(timer)
  }, [index, paused, hover, go])

  const slide = heroSlides[index]

  return (
    <section
      id="inicio"
      ref={section}
      aria-roledescription="carrossel"
      aria-label="Destaques da clínica"
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-night"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* fotos de fundo com zoom lento e parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          >
            <img
              src={slide.image}
              alt=""
              className="ken-burns h-full w-full object-cover"
              style={{ objectPosition: slide.position }}
              loading="eager"
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
        {/* véus escuros, como na referência */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-night to-transparent" />
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center"
        style={{ y: textY, opacity: fade }}
      >
        <h1 className="display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[5.2rem]">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.35 }}
          >
            Somos uma clínica
          </motion.span>
          <span className="block">
            odontológica{' '}
            <span className="relative inline-block overflow-hidden align-bottom">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={slide.word}
                  className="inline-block"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                >
                  {slide.word}.
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h1>

        <div className="mt-6 h-12 sm:h-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={slide.subtitle}
              className="max-w-xl text-base text-white/90 sm:text-lg"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease }}
            >
              {slide.subtitle}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/conversa" className="btn btn-violet">
            Agende agora
          </Link>
          <a href="#clinica" className="btn btn-outline">
            Conheça a clínica
          </a>
        </motion.div>
      </motion.div>

      {/* setas */}
      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-3 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center text-white/80 transition hover:-translate-x-1 hover:text-white md:left-8"
      >
        <span className="sr-only">Slide anterior</span>
        <ChevronLeft size={30} strokeWidth={1.4} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute top-1/2 right-3 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center text-white/80 transition hover:translate-x-1 hover:text-white md:right-8"
      >
        <span className="sr-only">Próximo slide</span>
        <ChevronRight size={30} strokeWidth={1.4} aria-hidden="true" />
      </button>

      {/* crédito + pontos */}
      <div className="absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-4 px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={slide.credit}
            className="text-center text-xs text-white/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {slide.credit}
          </motion.p>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          {heroSlides.map((item, i) => (
            <button
              key={item.word}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'true' : undefined}
              className="group grid h-6 w-6 place-items-center"
            >
              <span className="sr-only">Slide {i + 1}</span>
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/40 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Slide {index + 1} de {heroSlides.length}: clínica odontológica {slide.word}. {clinic.portfolioNote}
        </p>
      </div>
    </section>
  )
}
