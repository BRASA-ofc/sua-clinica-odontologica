import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'

export function WhatsAppButton() {
  const { scrollY } = useScroll()
  const [showTop, setShowTop] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 600
    setShowTop((current) => (current === next ? current : next))
  })

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 md:right-6 md:bottom-6">
      <AnimatePresence>
        {showTop ? (
          <motion.a
            key="topo"
            href="#inicio"
            className="grid h-9 w-9 place-items-center rounded-sm bg-white/10 text-white backdrop-blur transition-colors hover:bg-violet"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <span className="sr-only">Voltar ao topo</span>
            <ChevronUp size={16} aria-hidden="true" />
          </motion.a>
        ) : null}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 16 }}
      >
        <Link to="/conversa" className="group relative grid h-14 w-14 place-items-center" aria-label="Abrir a simulação de conversa">
          <span className="pulse-ring absolute inset-0 rounded-full bg-[#25d366]/60" aria-hidden="true" />
          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
            <WhatsAppIcon />
          </span>
        </Link>
      </motion.div>
    </div>
  )
}
