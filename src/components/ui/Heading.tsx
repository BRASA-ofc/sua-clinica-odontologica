import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  kicker?: string
  title: ReactNode
  text?: ReactNode
  align?: 'left' | 'center' | 'split'
  id?: string
}

/** Cabeçalho de seção: rótulo violeta, título em serifa e texto de apoio. */
export function Heading({ kicker, title, text, align = 'left', id }: Props) {
  if (align === 'split') {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <Reveal className="md:col-span-3 md:pt-4">{kicker ? <span className="kicker">{kicker}</span> : null}</Reveal>
        <div className="md:col-span-8">
          <Reveal delay={0.08}>
            <h2 id={id} className="display text-4xl sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h2>
          </Reveal>
          {text ? (
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ) : null}
        </div>
      </div>
    )
  }

  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {kicker ? (
        <Reveal>
          <span className="kicker">{kicker}</span>
        </Reveal>
      ) : null}
      <Reveal delay={0.08}>
        <h2 id={id} className="display mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
      </Reveal>
      {text ? (
        <Reveal delay={0.16}>
          <p className={`mt-6 text-[0.95rem] leading-relaxed text-muted ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {text}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
