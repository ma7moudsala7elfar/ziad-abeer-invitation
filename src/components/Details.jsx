import { motion } from 'framer-motion'

/**
 * Details — Date and Venue.
 * Two pieces of information, laid out cleanly.
 * No cards, no icons. Just text with hierarchy.
 */
export default function Details() {
  return (
    <section aria-labelledby="details-heading" data-section="details" className="relative z-10 py-12 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto"
      >
        <h2 id="details-heading" className="font-heading text-charcoal text-2xl md:text-3xl font-bold mb-10">
          موعد ومكان الحفل
        </h2>

        {/* Date */}
        <div className="mb-8">
          <p className="font-body text-taupe text-xs tracking-[0.2em] uppercase mb-2">
            التاريخ
          </p>
          <p className="font-heading text-charcoal text-2xl md:text-3xl font-bold">
            الأربعاء، ٩ سبتمبر
          </p>
          <p className="font-body text-charcoal-soft text-base mt-1">
            2026
          </p>
        </div>

        {/* Thin divider */}
        <div className="w-8 h-px bg-border mx-auto my-8" aria-hidden="true" />

        {/* Venue */}
        <div className="mb-8">
          <p className="font-body text-taupe text-xs tracking-[0.2em] uppercase mb-2">
            المكان
          </p>
          <p className="font-heading text-charcoal text-2xl md:text-3xl font-bold">
            قاعة سولو
          </p>
          <p className="font-body text-charcoal-soft text-base mt-1">
            التاسعة مساءً
          </p>
        </div>
      </motion.div>
    </section>
  )
}
