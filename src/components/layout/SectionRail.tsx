import { sections } from '../../data/clinic'
import { useActiveSection } from '../../hooks/useActiveSection'

/** Pontos verticais à direita, como na referência. */
export function SectionRail() {
  const active = useActiveSection()

  return (
    <nav className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col gap-1 lg:flex" aria-label="Seções da página">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-label={section.label}
          aria-current={active === section.id ? 'true' : undefined}
          className="group relative grid h-5 w-5 place-items-center"
        >
          <span
            className={`block rounded-full shadow-[0_0_0_1px_rgba(0,0,0,0.25)] transition-all duration-300 ${
              active === section.id ? 'h-2.5 w-2.5 bg-white' : 'h-1.5 w-1.5 bg-white/45 group-hover:bg-white'
            }`}
          />
          <span className="pointer-events-none absolute right-7 rounded-sm bg-violet px-2.5 py-1 font-ui text-[0.65rem] font-semibold tracking-[0.1em] whitespace-nowrap text-white uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
            {section.label}
          </span>
        </a>
      ))}
    </nav>
  )
}
