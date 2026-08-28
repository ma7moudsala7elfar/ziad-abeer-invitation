import { motion } from 'framer-motion'
import { Ornament } from './Ornament'

/**
 * Verse — the Quranic ayah.
 * Clean typography, generous line-height.
 * No card, no frame. Just text on ivory.
 */
export default function Verse() {
  return (
    <section aria-labelledby="verse-heading" data-section="verse" className="relative z-10 py-12 px-6">
      <h2 id="verse-heading" className="sr-only">من القرآن الكريم</h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
        className="max-w-xl mx-auto text-center"
      >
        <Ornament />

        <blockquote className="font-heading text-charcoal text-xl sm:text-2xl md:text-3xl leading-[2.4] font-normal px-2">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
          وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </blockquote>

        <p className="mt-6 font-body text-taupe text-sm tracking-wide">
          سورة الروم — ٢١
        </p>

        <Ornament />
      </motion.div>
    </section>
  )
}
