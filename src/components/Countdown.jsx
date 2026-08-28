import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Ornament } from './Ornament'

const TARGET = new Date('2026-09-09T18:00:00')

function calc() {
  const diff = TARGET - new Date()
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true }
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
    done: false,
  }
}

function Unit({ value, label }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="text-center min-w-14">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={display}
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="block font-heading text-charcoal font-bold text-4xl sm:text-5xl md:text-6xl tabular-nums"
        >
          {display}
        </motion.span>
      </AnimatePresence>
      <span className="block font-body text-taupe text-xs mt-2 tracking-wider">
        {label}
      </span>
    </div>
  )
}

/**
 * Countdown — Minimal.
 * Big numbers, small labels, thin separators.
 */
export default function Countdown() {
  const [t, setT] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section aria-labelledby="countdown-heading" data-section="countdown" className="relative z-10 py-12 px-6 text-center bg-ivory-warm">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8 }}
        className="max-w-lg mx-auto"
      >
        <h2 id="countdown-heading" className="font-heading text-charcoal text-2xl md:text-3xl font-bold mb-8">
          باقي على الحفل
        </h2>

        <div
          role="timer"
          aria-live="off"
          aria-label={`${t.d} يوم و ${t.h} ساعة و ${t.m} دقيقة`}
        >
          {t.done ? (
            <p className="font-heading text-gold text-3xl font-bold">
              حان الوقت
            </p>
          ) : (
            <div className="flex items-start justify-center gap-4 sm:gap-8">
              <Unit value={t.d} label="يوم" />
              <span className="font-heading text-gold-faint text-3xl sm:text-4xl mt-1" aria-hidden="true">:</span>
              <Unit value={t.h} label="ساعة" />
              <span className="font-heading text-gold-faint text-3xl sm:text-4xl mt-1" aria-hidden="true">:</span>
              <Unit value={t.m} label="دقيقة" />
              <span className="font-heading text-gold-faint text-3xl sm:text-4xl mt-1" aria-hidden="true">:</span>
              <Unit value={t.s} label="ثانية" />
            </div>
          )}
        </div>

        <Ornament />
      </motion.div>
    </section>
  )
}
