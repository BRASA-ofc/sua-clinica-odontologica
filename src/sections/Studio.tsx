import { motion } from 'framer-motion'
import { benefits, studio } from '../data/clinic'
import { Heading } from '../components/ui/Heading'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Studio() {
  return (
    <section id="clinica" className="relative scroll-mt-20 bg-coal" aria-labelledby="clinica-titulo">
      <div className="mx-auto max-w-[1240px] px-5 pt-28 pb-24 md:px-10 md:pt-36">
        <Heading id="clinica-titulo" align="split" kicker={studio.kicker} title={studio.title} text={studio.text} />

        <div className="-mx-5 mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {studio.cards.map((card, i) => (
            <motion.article
              key={card.title}
              className="group relative aspect-[9/15] w-[72vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-graphite md:w-auto md:max-w-none"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, ease, delay: i * 0.12 }}
            >
              <Photo
                src={card.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
              />
              <div className="shade-bottom absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="mb-3 block h-px w-8 bg-violet-soft transition-all duration-500 group-hover:w-16" />
                <h3 className="font-serif text-2xl">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{card.text}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-white/5 bg-white/5 lg:grid-cols-4">
          {benefits.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} y={24} className="bg-coal p-6 md:p-8">
              <p className="font-serif text-xl">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
