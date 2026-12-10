import { motion } from 'framer-motion'
import { Check, ScanLine, Sparkles, FileText, MonitorSmartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { differentials } from '../data/clinic'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const
const icons = [ScanLine, MonitorSmartphone, Sparkles, FileText]

export function Differentials() {
  const [first, second, ...rest] = differentials.gallery
  return (
    <section id="diferenciais" className="hex-bg relative scroll-mt-20" aria-labelledby="diferenciais-titulo">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="kicker">{differentials.kicker}</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="diferenciais-titulo" className="display mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]">
                {differentials.title} <em className="text-violet-soft">{differentials.titleEnd}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-muted">{differentials.text}</p>
            </Reveal>
          </div>
          <ul className="grid content-end gap-4 sm:grid-cols-2 lg:pb-2">
            {differentials.audience.map((item, i) => (
              <motion.li
                key={item}
                className="flex items-center gap-3 text-sm text-white/85"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.07 }}
              >
                <span className="check-dot">
                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-24">
          <h3 className="display max-w-3xl text-3xl sm:text-4xl">
            Benefícios do fluxo digital em todos os tratamentos da clínica
          </h3>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.cards.map((card, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={card.title}
                className="panel p-7"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease, delay: i * 0.1 }}
              >
                <Icon size={30} strokeWidth={1.4} className="text-violet-soft" aria-hidden="true" />
                <p className="mt-6 font-ui text-lg font-semibold">{card.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{card.text}</p>
              </motion.div>
            )
          })}
        </div>

        <Reveal className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-white/50">
            * Recursos descritos de forma ilustrativa. Este é um projeto de portfólio: nenhum atendimento é realizado.
          </p>
          <Link to="/conversa" className="btn btn-violet">
            Agende agora
          </Link>
        </Reveal>
      </div>

      {/* galeria em mosaico, de ponta a ponta */}
      <div className="grid grid-cols-2 gap-1 bg-night md:grid-cols-4">
        {[first, second].map((item, i) => (
          <GalleryTile key={item.image + i} {...item} className="col-span-1 aspect-[4/3] md:col-span-2" delay={i * 0.1} />
        ))}
        {rest.map((item, i) => (
          <GalleryTile
            key={item.image + i}
            {...item}
            className={
              i === rest.length - 1 ? 'col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square' : 'aspect-square'
            }
            delay={0.15 + i * 0.08}
          />
        ))}
        <Link
          to="/conversa"
          className="group relative col-span-2 grid aspect-[2/1] place-items-center bg-violet p-6 text-center md:col-span-1 md:aspect-square"
        >
          <span>
            <span className="font-serif text-3xl leading-tight">Venha conhecer</span>
            <span className="mt-3 block font-ui text-[0.7rem] font-semibold tracking-[0.2em] uppercase transition-transform duration-500 group-hover:translate-x-2">
              Agendar visita →
            </span>
          </span>
        </Link>
      </div>
    </section>
  )
}

function GalleryTile({ image, alt, className, delay }: { image: string; alt: string; className: string; delay: number }) {
  return (
    <motion.figure
      className={`group relative overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1.1, delay }}
    >
      <Photo src={image} alt={alt} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
      <span className="absolute inset-0 bg-night/20 transition-colors duration-500 group-hover:bg-transparent" />
    </motion.figure>
  )
}
