import { motion } from 'framer-motion'
import { Ornament } from './Ornament'

/**
 * Blessing — A single, beautiful prayer.
 * Not a card grid. Just a typographic moment.
 */
export default function Blessing() {
  return (
    <section aria-label="الدعاء" data-section="blessing" className="relative z-10 py-16 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
        className="max-w-md mx-auto"
      >
        <p className="font-heading text-charcoal text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed">
          اللهم بارك لهما
          <br />
          وبارك عليهما
          <br />
          وجمع بينهما في خير
        </p>

        <Ornament />

        <p className="font-heading text-gold italic text-lg md:text-xl">
          دمتم في أجمل أيام حياتكما
        </p>
      </motion.div>
    </section>
  )
}
