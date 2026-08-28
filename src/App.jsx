import { useState } from 'react'
import FloatingParticles from './components/FloatingParticles'
import ParallaxLayer from './components/ParallaxLayer'
import EntranceGate from './components/EntranceGate'
import ScrollProgress from './components/ScrollProgress'
import Opening from './components/Opening'
import Portrait from './components/Portrait'
import Verse from './components/Verse'
import Details from './components/Details'
import Countdown from './components/Countdown'
import Blessing from './components/Blessing'
import MusicPlayer from './components/MusicPlayer'
import Footer from './components/Footer'

/**
 * App — the entire invitation in one scroll.
 *
 * Flow:
 * 1. EntranceGate shows first (full-screen)
 * 2. User clicks → gate splits open, music starts
 * 3. Main content is revealed underneath
 * 4. ScrollProgress shows on desktop
 */
export default function App() {
  const [started, setStarted] = useState(false)

  return (
    <>
      <EntranceGate onOpen={() => setStarted(true)} />
      <FloatingParticles />
      <ParallaxLayer />
      {started && <ScrollProgress />}
      <main>
        <Opening />
        <Portrait />
        <Verse />
        <Details />
        <Countdown />
        <Blessing />
        <Footer />
      </main>
      <MusicPlayer autoPlay={started} />
    </>
  )
}
