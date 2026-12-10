import { motion } from 'framer-motion'
import { Clock3, MapPin, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { clinic, contactCopy } from '../data/clinic'
import { Heading } from '../components/ui/Heading'
import { Reveal } from '../components/ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Contact() {
  const cards = [
    {
      icon: Clock3,
      title: 'Horários',
      lines: clinic.hours.map((item) => `${item.days}: ${item.time}`),
    },
    {
      icon: MessageSquare,
      title: 'Contato',
      lines: [clinic.phoneDisplay, 'Número fictício, apenas demonstrativo'],
    },
    {
      icon: MapPin,
      title: 'Estamos aqui',
      lines: [clinic.address.line, clinic.address.city],
    },
  ]

  return (
    <>
      <section id="contato" className="hex-bg relative scroll-mt-20" aria-labelledby="contato-titulo">
        <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-32">
          <Heading
            id="contato-titulo"
            align="center"
            kicker="Fale conosco"
            title="Pode contar com a gente ;)"
            text="A equipe está pronta para receber você e ajudar a deixar o seu sorriso sempre bonito. Para seu conforto, atendemos em horários estendidos e também aos sábados."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                className="panel px-6 py-10 text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              >
                <card.icon size={34} strokeWidth={1.4} className="mx-auto text-violet-soft" aria-hidden="true" />
                <p className="mt-6 font-ui text-lg font-semibold">{card.title}</p>
                {card.lines.map((line) => (
                  <p key={line} className="mt-2 text-sm leading-relaxed text-muted">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
          <Reveal className="mt-14 border-t border-white/10 pt-14 text-center">
            <Link to="/conversa" className="btn btn-violet">
              {contactCopy.action}
            </Link>
            <p className="mt-4 text-xs text-white/45">{contactCopy.lead}</p>
          </Reveal>
        </div>
      </section>

      {/* faixa violeta de chamada final */}
      <section className="relative overflow-hidden bg-violet" aria-labelledby="cta-titulo">
        <motion.div
          className="pointer-events-none absolute -top-1/2 left-1/2 h-[200%] w-[60%] -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
          animate={{ x: ['-70%', '-30%', '-70%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center">
          <Reveal>
            <span className="font-ui text-[0.7rem] font-semibold tracking-[0.2em] uppercase">Esperamos por você</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="cta-titulo" className="display mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]">
              {contactCopy.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-white/85">Pré-agende rapidamente pela conversa simulada.</p>
            <Link to="/conversa" className="btn btn-white mt-9">
              Marque sua consulta
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
