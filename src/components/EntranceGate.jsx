import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * EntranceGate — a full-screen overlay that feels like opening
 * a physical invitation envelope. Two halves split apart on click.
 *
 * Clicking counts as user interaction, which lets the browser
 * autoplay audio — solving the autoplay restriction elegantly.
 */
export default function EntranceGate({ onOpen }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    setOpening(true)
    // Slight delay so the animation starts before we trigger music
    setTimeout(() => onOpen(), 200)
  }

  return (
    <AnimatePresence>
      {!opening ? (
        /* Static state — waiting for click */
        <motion.div
          key="gate"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center cursor-pointer select-none"
          onClick={handleOpen}
          onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
          role="button"
          tabIndex={0}
          aria-label="افتح الدعوة"
        >
          {/* Top half */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-ivory" />
          {/* Bottom half */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ivory-warm" />

          {/* Content — centered above the split line */}
          <div className="relative z-10 text-center px-6">
            {/* Decorative top line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="w-16 h-px bg-gold mx-auto mb-8"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-heading text-gold text-sm tracking-[0.3em] mb-6"
            >
              دعوة حفل خطوبة
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-charcoal font-bold leading-tight mb-2"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 4.5rem)' }}
            >
              زيـاد
              <span className="text-gold mx-2 font-normal" style={{ fontSize: '0.5em' }}>&</span>
              عبيـر
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="font-body text-taupe text-sm tracking-wider mb-10"
            >
              ٩ سبتمبر ٢٠٢٦
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="inline-flex flex-col items-center gap-3"
            >
              <span className="font-body text-charcoal-soft text-sm">
                اضغط لفتح الدعوة
              </span>
              {/* Pulsing ring */}
              <span className="relative flex items-center justify-center">
                <span className="absolute w-12 h-12 rounded-full border border-gold animate-ping opacity-20" />
                <span className="w-10 h-10 rounded-full border border-gold flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-gold -rotate-90">
                    <path d="M7 1v12M7 13l5-5M7 13l-5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </span>
            </motion.div>

            {/* Decorative bottom line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="w-16 h-px bg-gold mx-auto mt-10"
            />
          </div>
        </motion.div>
      ) : (
        /* Opening animation — two halves split apart */
        <>
          <motion.div
            key="gate-top"
            initial={{ y: 0 }}
            animate={{ y: '-100%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-x-0 top-0 h-1/2 bg-ivory z-[100]"
          />
          <motion.div
            key="gate-bottom"
            initial={{ y: 0 }}
            animate={{ y: '100%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-x-0 bottom-0 h-1/2 bg-ivory-warm z-[100]"
          />
        </>
      )}
    </AnimatePresence>
  )
}
