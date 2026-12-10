import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { faq } from '../data/clinic'
import { Heading } from '../components/ui/Heading'

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-white/10">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span
          className={`font-serif text-xl transition-colors duration-300 sm:text-2xl ${
            open ? 'text-violet-soft' : 'text-white group-hover:text-violet-soft'
          }`}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
            open ? 'border-violet bg-violet text-white' : 'border-white/20 text-white/80'
          }`}
        >
          <Plus size={16} aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            key="answer"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-2xl pb-7 leading-relaxed text-muted">{a}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="duvidas" className="relative scroll-mt-20 bg-coal" aria-labelledby="duvidas-titulo">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-28 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Heading id="duvidas-titulo" kicker="Dúvidas" title="Perguntas frequentes" />
        </div>
        <ul className="border-t border-white/10 lg:col-span-8">
          {faq.map((item, i) => (
            <Item key={item.q} q={item.q} a={item.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
