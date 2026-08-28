import { motion } from 'framer-motion'
import { Ornament } from './Ornament'

/**
 * Opening — Bismillah, announcement type, and the couple's names.
 * This is the first thing visitors see. It needs to feel
 * like opening a physical invitation envelope.
 */
export default function Opening() {
  return (
    <header role="banner" data-section="opening" className="relative z-10 pt-20 pb-8 px-6 text-center">
      {/* Bismillah — small, reverent, not decorative */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="font-heading text-gold text-base mb-10 tracking-wide"
      >
        بسم الله الرحمن الرحيم
      </motion.p>

      {/* Announcement line */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="font-body text-taupe text-sm tracking-[0.25em] uppercase mb-6"
      >
        دعوة حفل خطوبة
      </motion.p>

      {/* The Names — this is the hero. Large, calligraphic, commanding. */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="font-heading text-charcoal font-bold leading-tight mb-4"
        style={{ fontSize: 'clamp(3rem, 10vw, 5.5rem)' }}
      >
        زيـاد
        <span className="text-gold mx-3 font-normal" style={{ fontSize: '0.6em' }}>&</span>
        عبيـر
      </motion.h1>

      <Ornament />

      {/* Invitation line */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="font-body text-charcoal-soft text-base md:text-lg max-w-md mx-auto leading-relaxed"
      >
        يتشرفان بدعوتكم لحضور حفل خطوبتهما
      </motion.p>
    </header>
  )
}
