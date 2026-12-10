import { motion } from 'framer-motion'
import { dentist } from '../data/clinic'
import { CountUp } from '../components/ui/CountUp'
import { Heading } from '../components/ui/Heading'
import { Photo } from '../components/ui/Photo'
import { Reveal } from '../components/ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Dentist() {
  return (
    <section id="profissional" className="relative scroll-mt-20 bg-night" aria-labelledby="profissional-titulo">
      <div className="mx-auto max-w-[1240px] px-5 py-28 md:px-10 md:py-32">
        <Heading
          id="profissional-titulo"
          align="split"
          kicker="Profissional"
          title="Uma equipe para cuidar de você com calma"
          text="Atendimento feito por quem ama o que faz: escuta, planejamento individual e explicações claras em cada etapa."
        />

        <div className="mt-16 grid grid-cols-1 items-end gap-12 md:grid-cols-12">
          <motion.figure
            className="group relative overflow-hidden rounded-[10px] md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-4"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, ease }}
          >
            <Photo
              src={dentist.portrait}
              alt={dentist.portraitAlt}
              className="aspect-[9/14] w-full object-cover object-[22%_30%] grayscale-[35%] transition-all duration-[1.4s] ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="shade-bottom absolute inset-0" />
            <figcaption className="absolute inset-x-0 bottom-0 p-7">
              <p className="font-serif text-2xl sm:text-3xl">{dentist.name}</p>
              <p className="mt-1 text-sm text-white/70">{dentist.role}</p>
              <p className="mt-2 font-ui text-[0.62rem] font-semibold tracking-[0.16em] text-violet-soft uppercase">
                {dentist.credential}
              </p>
            </figcaption>
          </motion.figure>

          <div className="md:col-span-6 lg:col-span-4">
            <Reveal>
              <p className="font-serif text-2xl leading-snug text-white/90 italic">“{dentist.bio}”</p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              {dentist.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-5xl text-violet-soft">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {dentist.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/15 px-4 py-1.5 font-ui text-[0.68rem] font-semibold tracking-[0.12em] text-white/85 uppercase"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
