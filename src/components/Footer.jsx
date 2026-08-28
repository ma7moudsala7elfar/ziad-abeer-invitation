/**
 * Footer — just a thin line and the couple's initials.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 py-10 text-center">
      <div className="w-16 h-px bg-border mx-auto mb-6" aria-hidden="true" />
      <p className="font-heading text-gold text-sm">
        ز & ع
      </p>
      <p className="font-body text-taupe text-xs mt-2">
        ٩ / ٩ / ٢٠٢٦
      </p>
    </footer>
  )
}
