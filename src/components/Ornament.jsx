/**
 * Ornament — a thin gold line separator.
 * The only decorative element. Used between sections.
 */
export function Ornament() {
  return (
    <div className="flex items-center justify-center gap-4 my-10" aria-hidden="true">
      <span className="block w-12 h-px bg-gold-faint" />
      <span className="block w-1.5 h-1.5 rounded-full bg-gold" />
      <span className="block w-12 h-px bg-gold-faint" />
    </div>
  )
}
