import { useEffect, useRef } from 'react'

/**
 * ParallaxLayer — a subtle decorative background layer
 * that moves at a slower rate than the main content.
 *
 * Uses lightweight CSS transforms driven by requestAnimationFrame.
 * Renders faint gold geometric shapes (diamonds, circles, lines)
 * inspired by arabesque patterns.
 */
export default function ParallaxLayer() {
  const layerRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const handleScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY
        // Move at 30% of scroll speed — subtle parallax
        layer.style.transform = `translateY(${scrollY * 0.3}px)`
        rafRef.current = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden will-change-transform"
    >
      {/* Top-right diamond */}
      <svg className="absolute top-[10%] right-[8%] w-20 h-20 opacity-[0.04]" viewBox="0 0 80 80">
        <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)"
          fill="none" stroke="#B89B5E" strokeWidth="0.5" />
      </svg>

      {/* Mid-left concentric circles */}
      <svg className="absolute top-[35%] left-[5%] w-28 h-28 opacity-[0.03]" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="20" fill="none" stroke="#B89B5E" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#B89B5E" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="48" fill="none" stroke="#B89B5E" strokeWidth="0.2" />
      </svg>

      {/* Mid-right star pattern */}
      <svg className="absolute top-[55%] right-[6%] w-16 h-16 opacity-[0.04]" viewBox="0 0 64 64">
        <path d="M32 4 L36 28 L60 32 L36 36 L32 60 L28 36 L4 32 L28 28 Z"
          fill="none" stroke="#B89B5E" strokeWidth="0.5" />
      </svg>

      {/* Bottom-left diamond */}
      <svg className="absolute top-[75%] left-[10%] w-14 h-14 opacity-[0.03]" viewBox="0 0 56 56">
        <rect x="14" y="14" width="28" height="28" transform="rotate(45 28 28)"
          fill="none" stroke="#B89B5E" strokeWidth="0.5" />
      </svg>

      {/* Far bottom-right */}
      <svg className="absolute top-[90%] right-[15%] w-24 h-24 opacity-[0.03]" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="24" fill="none" stroke="#B89B5E" strokeWidth="0.3" />
        <rect x="28" y="28" width="40" height="40" transform="rotate(45 48 48)"
          fill="none" stroke="#B89B5E" strokeWidth="0.3" />
      </svg>
    </div>
  )
}
