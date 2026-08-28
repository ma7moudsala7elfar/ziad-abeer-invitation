import { useState, useEffect, useRef } from 'react'

/**
 * Section IDs must match the `data-section` attributes
 * in the actual page sections. This component observes
 * which section is currently in the viewport and highlights
 * the corresponding dot.
 */
const SECTIONS = [
  { id: 'opening', label: 'الافتتاح' },
  { id: 'portrait', label: 'الصورة' },
  { id: 'verse', label: 'الآية' },
  { id: 'details', label: 'التفاصيل' },
  { id: 'countdown', label: 'العد التنازلي' },
  { id: 'blessing', label: 'الدعاء' },
]

export default function ScrollProgress() {
  const [active, setActive] = useState(0)
  const observerRef = useRef(null)

  useEffect(() => {
    const els = SECTIONS.map(s => document.querySelector(`[data-section="${s.id}"]`)).filter(Boolean)
    if (els.length === 0) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Find the entry with the highest intersection ratio
        let best = null
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry
            }
          }
        })
        if (best) {
          const idx = els.indexOf(best.target)
          if (idx !== -1) setActive(idx)
        }
      },
      { threshold: [0.2, 0.5, 0.8], rootMargin: '-10% 0px -10% 0px' }
    )

    els.forEach(el => observerRef.current.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.querySelector(`[data-section="${id}"]`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <nav
      aria-label="تنقل الأقسام"
      className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3"
    >
      {SECTIONS.map((section, i) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          aria-label={section.label}
          aria-current={i === active ? 'true' : undefined}
          className="group relative flex items-center"
        >
          {/* Tooltip */}
          <span className="absolute left-full mr-3 pr-3 font-body text-xs text-charcoal-soft opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {section.label}
          </span>

          {/* Dot */}
          <span
            className={`block rounded-full transition-all duration-300 ${
              i === active
                ? 'w-2.5 h-2.5 bg-gold'
                : 'w-1.5 h-1.5 bg-gold-faint hover:bg-gold/60'
            }`}
          />
        </button>
      ))}
    </nav>
  )
}
