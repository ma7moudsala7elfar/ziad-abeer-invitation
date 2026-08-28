import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MUSIC_URL = '/music.mp3'

/**
 * MusicPlayer — a small, unobtrusive toggle.
 * Positioned bottom-left. Plays Taimour & Shafika theme.
 *
 * When `autoPlay` becomes true (from EntranceGate click),
 * music starts immediately — no second click needed.
 */
export default function MusicPlayer({ autoPlay = false }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const hasAutoPlayed = useRef(false)

  // Autoplay when gate is opened
  useEffect(() => {
    if (autoPlay && !hasAutoPlayed.current && audioRef.current) {
      hasAutoPlayed.current = true
      audioRef.current.volume = 0.5
      audioRef.current.play()
        .then(() => setPlaying(true))
        .catch(() => {}) // Browser may still block — that's fine
    }
  }, [autoPlay])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.volume = 0.5
      audioRef.current.play()
        .then(() => { setPlaying(true); setError(false) })
        .catch(() => setError(true))
    }
  }

  return (
    <AnimatePresence>
      {autoPlay && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="fixed bottom-5 left-5 z-50"
        >
          <audio ref={audioRef} src={MUSIC_URL} loop preload="auto" onError={() => setError(true)} />

          <button
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
            className="w-10 h-10 rounded-full border border-gold bg-ivory text-gold flex items-center justify-center transition-colors duration-200 hover:bg-gold hover:text-ivory focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span className="text-sm" aria-hidden="true">
              {error ? '✕' : playing ? '❚❚' : '▶'}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
