/** Monograma em serifa + nome em duas linhas, no espírito da referência. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 text-white ${className}`}>
      <span className="font-serif text-[2.1rem] leading-none font-medium tracking-[-0.06em]">SC</span>
      <span className="flex flex-col border-l border-white/30 pl-3 leading-none">
        <span className="font-ui text-[0.78rem] font-semibold tracking-[0.08em] uppercase">
          Sua<span className="font-medium text-white/70">Clínica</span>
        </span>
        <span className="mt-1 font-ui text-[0.52rem] font-medium tracking-[0.42em] text-white/60 uppercase">
          Odontologia
        </span>
      </span>
    </span>
  )
}
