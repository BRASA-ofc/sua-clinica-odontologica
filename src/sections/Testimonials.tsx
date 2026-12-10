import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/clinic'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Reveal } from '../components/ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

/** Faixa de citação com foto ao fundo — depoimentos fictícios. */
export function Testimonials() {
  const paused = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), 6500)
    return () => window.clearTimeout(timer)
  }, [index, paused])

  const item = testimonials[index]

  return (
    <section
      id="depoimentos"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden bg-night"
      aria-labelledby="depoimentos-titulo"
    >
      <motion.div className="absolute -inset-y-[20%] inset-x-0" style={{ y }} aria-hidden="true">
        <img src="/images/consult.jpg" alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
      </motion.div>
      <div className="absolute inset-0 bg-night/85" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-5 py-28 text-center md:py-36">
        <Reveal>
          <h2 id="depoimentos-titulo" className="kicker">
            Sua saúde bucal está em dia?
          </h2>
        </Reveal>
        <div className="mt-10 grid min-h-[220px] place-items-center sm:min-h-[180px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease }}
            >
              <blockquote className="display text-3xl leading-snug italic sm:text-[2.6rem]">“{item.text}”</blockquote>
              <figcaption className="mt-8 font-ui text-[0.72rem] font-semibold tracking-[0.18em] text-white/70 uppercase">
                {item.name} <span className="text-violet-soft">·</span> paciente fictício
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? 'true' : undefined}
              className="group grid h-6 w-6 place-items-center"
            >
              <span className="sr-only">Depoimento {i + 1}</span>
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'w-6 bg-violet-soft' : 'w-1.5 bg-white/35 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs text-white/45">Depoimentos fictícios, criados para este portfólio.</p>
      </div>
    </section>
  )
}
