import { ArrowRight } from 'lucide-react'
import { clinic, navLinks, services } from '../../data/clinic'
import { Logo } from '../ui/Logo'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative z-10 bg-night">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-5 py-20 sm:grid-cols-2 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 text-sm text-white/70">Direitos autorais © {YEAR}</p>
          <p className="mt-6 max-w-sm border-t border-white/10 pt-6 text-xs leading-relaxed text-white/45">
            {clinic.disclaimer}
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="font-serif text-xl">Tratamentos</p>
          <ul className="mt-5 space-y-2.5">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="font-serif text-xl">Navegar</p>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-serif text-xl">Contatos</p>
          <p className="mt-5 text-sm leading-relaxed text-white/70">{clinic.address.line}</p>
          <p className="text-sm leading-relaxed text-white/70">{clinic.address.city}</p>
          <p className="mt-4 text-sm text-white/70">{clinic.phoneDisplay}</p>
        </div>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto max-w-[1240px] px-5 py-6 pr-24 text-xs text-white/40 md:px-10">
          Portfólio fictício · sem atendimento real · fotos ilustrativas
        </p>
      </div>
    </footer>
  )
}
