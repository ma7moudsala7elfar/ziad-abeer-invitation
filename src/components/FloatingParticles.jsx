import { useEffect, useRef } from 'react'

/**
 * Subtle floating particles — gold dots and rose petals only.
 * Very sparse, very slow. They should feel like dust motes
 * floating in warm afternoon light, not a snowstorm.
 */
export default function FloatingParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Very few particles — 12 max
    const count = Math.min(12, Math.floor(window.innerWidth / 120))
    const particles = Array.from({ length: count }, () => spawn(true))

    function spawn(initial = false) {
      const isPetal = Math.random() > 0.5
      return {
        x: Math.random() * canvas.width,
        y: initial ? Math.random() * canvas.height : -20,
        size: isPetal ? 6 + Math.random() * 6 : 2 + Math.random() * 2,
        vy: 0.3 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        opacity: 0.15 + Math.random() * 0.2,
        swing: Math.random() * 100,
        swingFreq: 0.005 + Math.random() * 0.01,
        isPetal,
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.swing += p.swingFreq
        p.x += p.vx + Math.sin(p.swing) * 0.2
        p.y += p.vy
        p.rotation += p.rotSpeed

        if (p.y > canvas.height + 30) {
          particles[i] = spawn()
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.globalAlpha = p.opacity

        if (p.isPetal) {
          // Soft rose petal shape
          ctx.fillStyle = '#D4B8A8'
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.bezierCurveTo(-p.size * 0.4, -p.size * 0.5, -p.size * 0.8, p.size * 0.3, 0, p.size)
          ctx.bezierCurveTo(p.size * 0.8, p.size * 0.3, p.size * 0.4, -p.size * 0.5, 0, 0)
          ctx.fill()
        } else {
          // Tiny gold circle
          ctx.fillStyle = '#B89B5E'
          ctx.beginPath()
          ctx.arc(0, 0, p.size, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      })

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}
