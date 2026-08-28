import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Portrait — the couple's photo.
 * Simple thin gold border. No multi-layered frames.
 * The photo speaks for itself.
 */
export default function Portrait() {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <section aria-label="صورة العروسين" data-section="portrait" className="relative z-10 py-8 px-6">
      <motion.figure
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-sm mx-auto m-0"
      >
        <div className="relative border border-gold p-1 rounded-sm">
          {/* Skeleton */}
          {!loaded && !error && (
            <div className="aspect-[9/16] bg-ivory-warm animate-pulse rounded-sm" />
          )}

          {/* Error state */}
          {error && (
            <div className="aspect-[9/16] bg-ivory-warm flex items-center justify-center rounded-sm">
              <p className="font-body text-taupe text-sm">زياد و عبير</p>
            </div>
          )}

          {/* Actual image */}
          <img
            src="/couple.png"
            alt="زياد وعبير في حفل خطوبتهما"
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            className={`w-full rounded-sm transition-opacity duration-700 ${
              loaded && !error ? 'opacity-100' : 'opacity-0 absolute inset-1'
            }`}
          />
        </div>

        <figcaption className="text-center mt-4">
          <p className="font-heading text-gold text-sm italic">
            فرحتنا تكتمل بحضوركم
          </p>
        </figcaption>
      </motion.figure>
    </section>
  )
}
