import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/clinic'
import { Heading } from '../components/ui/Heading'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

type Service = (typeof services)[number]

export function Services() {
  return (
    <section id="tratamentos" className="relative scroll-mt-20 bg-coal" aria-labelledby="tratamentos-titulo">
      <div className="mx-auto max-w-[1240px] px-5 pt-28 pb-20 md:px-10 md:pt-32">
        <Heading
          id="tratamentos-titulo"
          align="center"
          kicker="Especialidades"
          title="Todos os tratamentos em um só lugar"
          text="Da prevenção ao alinhamento, cada cuidado começa com uma avaliação completa e um plano explicado."
        />
      </div>
      <div className="border-t border-white/5">
        {services.map((service, i) => (
          <ServiceBlock key={service.id} service={service} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function ServiceBlock({ service, reverse }: { service: Service; reverse: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <article
      ref={ref}
      id={service.id}
      className="grid grid-cols-1 border-b border-white/5 lg:min-h-[640px] lg:grid-cols-2"
      aria-labelledby={`${service.id}-titulo`}
    >
      <div className={`relative h-[62vw] max-h-[520px] overflow-hidden lg:h-auto lg:max-h-none ${reverse ? 'lg:order-2' : ''}`}>
        <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y }}>
          <Photo src={service.image} alt={service.imageAlt} className="h-full w-full object-cover" />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-coal"
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.18, 1] }}
          style={{ originX: reverse ? 0 : 1 }}
          aria-hidden="true"
        />
      </div>

      <div className={`flex items-center bg-graphite ${reverse ? 'lg:justify-end' : ''}`}>
        <div className="w-full max-w-[560px] px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          <Reveal>
            <span className="kicker">
              {service.index} · {service.kicker}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 id={`${service.id}-titulo`} className="display mt-4 text-4xl sm:text-[2.9rem]">
              {service.title}
            </h3>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-white/80">{service.summary}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
          </Reveal>
          <ul className="mt-7 space-y-3">
            {service.notes.map((note, i) => (
              <motion.li
                key={note}
                className="flex items-center gap-3 text-sm text-white/85"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.08 }}
              >
                <span className="check-dot">
                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                {note}
              </motion.li>
            ))}
          </ul>
          <Reveal delay={0.25}>
            <Link to="/conversa" state={{ topic: service.title }} className="btn btn-violet group mt-10">
              Consulte nosso especialista
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
