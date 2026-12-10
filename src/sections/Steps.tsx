import { motion } from 'framer-motion'
import { steps } from '../data/clinic'
import { Heading } from '../components/ui/Heading'

const ease = [0.22, 1, 0.36, 1] as const

/** Como funciona a primeira consulta, em três passos. */
export function Steps() {
  return (
    <section id="como-funciona" className="relative scroll-mt-20 bg-coal" aria-labelledby="passos-titulo">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10">
        <Heading
          id="passos-titulo"
          align="split"
          kicker="Primeira consulta"
          title={
            <>
              Como funciona a <em className="text-violet-soft">sua visita</em>
            </>
          }
        />
        <ol className="mt-16 grid grid-cols-1 border-t border-white/10 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.li
              key={step.index}
              className="group relative border-b border-white/10 py-10 md:border-r md:border-b-0 md:px-10 md:first:pl-0 md:last:border-r-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.14 }}
            >
              <motion.span
                className="absolute top-[-1px] left-0 h-px bg-violet-soft md:first:left-0"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.2 }}
                aria-hidden="true"
              />
              <span className="font-serif text-6xl text-white/15 transition-colors duration-500 group-hover:text-violet-soft">
                {step.index}
              </span>
              <p className="mt-6 font-serif text-2xl">{step.title}</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
