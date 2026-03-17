import { useEffect, useRef } from 'react'

const ARABIC_CHARS = 'بتثجحخدذرزسشصضطظعغفقكلمنهوي'
const CODE_CHARS = '01{}()[]<>/\\;:'

function getRandomChar() {
  const pool = Math.random() < 0.3 ? ARABIC_CHARS : CODE_CHARS
  return pool[Math.floor(Math.random() * pool.length)]
}

function drawIslamicStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number = 8
) {
  const step = Math.PI / points
  ctx.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const angle = i * step - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    const x = cx + r * Math.cos(angle)
    const y = cy + r * Math.sin(angle)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
}

export default function MatrixGeoBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animFrameId: number
    let width = window.innerWidth
    let height = window.innerHeight

    const FONT_SIZE = 16
    let columns = Math.floor(width / FONT_SIZE)
    let drops: number[] = Array(columns).fill(0).map(() => Math.random() * -50)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      columns = Math.floor(width / FONT_SIZE)
      drops = Array(columns).fill(0).map(() => Math.random() * -50)
    }

    canvas.width = width
    canvas.height = height
    window.addEventListener('resize', resize)

    let frame = 0

    const draw = () => {
      frame++
      // Fade trail
      ctx.fillStyle = 'rgba(5, 5, 8, 0.05)'
      ctx.fillRect(0, 0, width, height)

      // Layer 1: Islamic 8-pointed star tessellation (drawn every ~60 frames on resize or once)
      if (frame === 1) {
        const starSize = 60
        const spacing = starSize * 2.2
        const rows = Math.ceil(height / spacing) + 2
        const cols = Math.ceil(width / spacing) + 2

        ctx.strokeStyle = '#d4a01712'
        ctx.lineWidth = 0.8
        ctx.fillStyle = '#d4a01708'

        for (let row = -1; row < rows; row++) {
          for (let col = -1; col < cols; col++) {
            const offsetX = (row % 2) * (spacing / 2)
            const cx = col * spacing + offsetX
            const cy = row * spacing

            drawIslamicStar(ctx, cx, cy, starSize * 0.45, starSize * 0.2, 8)
            ctx.fill()
            ctx.stroke()

            // Inner smaller star
            drawIslamicStar(ctx, cx, cy, starSize * 0.18, starSize * 0.08, 8)
            ctx.fill()
            ctx.stroke()
          }
        }
      }

      // Layer 2: Matrix rain - slower (every 3 frames)
      if (frame % 3 === 0) {
        ctx.font = `${FONT_SIZE}px 'JetBrains Mono', monospace`

        for (let i = 0; i < drops.length; i++) {
          const char = getRandomChar()
          const x = i * FONT_SIZE
          const y = drops[i] * FONT_SIZE

          // Head char — bright green
          const brightness = Math.random() > 0.95 ? 1 : 0.6
          if (brightness === 1) {
            ctx.fillStyle = '#ffffff'
            ctx.shadowColor = '#00ff41'
            ctx.shadowBlur = 8
          } else {
            ctx.fillStyle = `rgba(0, 255, 65, ${brightness})`
            ctx.shadowColor = 'transparent'
            ctx.shadowBlur = 0
          }

          ctx.fillText(char, x, y)
          ctx.shadowBlur = 0

          if (drops[i] * FONT_SIZE > height && Math.random() > 0.975) {
            drops[i] = 0
          }
          drops[i] += 0.5
        }
      }

      animFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  )
}
