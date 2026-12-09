
import { useEffect, useRef } from 'react'

interface Point {
  x: number
  y: number
  z: number
}

const PARTICLE_COUNT = 240

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rotation = 0
    let animationId = 0
    let previousTime = 0

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const points: Point[] = []
    const connections: [number, number][] = []

    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    // Generate evenly distributed spherical particles.
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i

      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      })
    }

    // Precompute connections to reduce per-frame calculations.
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i]
        const b = points[j]

        const distance = Math.hypot(
          a.x - b.x,
          a.y - b.y,
          a.z - b.z
        )

        if (distance < 0.29) {
          connections.push([i, j])
        }
      }
    }

    function resize() {
      if (!canvas || !ctx) return

      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = rect.width
      height = rect.height

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function handlePointer(event: PointerEvent) {
      if (!canvas || motionPreference.matches) return

      const rect = canvas.getBoundingClientRect()

      if (!rect.width || !rect.height) return

      target.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 1.2

      target.y =
        ((event.clientY - rect.top) / rect.height - 0.5) * 1.2
    }

    function resetPointer() {
      target.x = 0
      target.y = 0
    }

    function draw(time = 0) {
      if (!ctx) return

      const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0

      previousTime = time

      if (!motionPreference.matches) {
        rotation += delta * 0.25

        pointer.x += (target.x - pointer.x) * 0.06
        pointer.y += (target.y - pointer.y) * 0.06
      }

      ctx.clearRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      const radius = Math.min(width, height) * 0.29

      if (radius <= 0) return

      // Ambient lighting.
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius * 1.9
      )

      glow.addColorStop(0, 'rgba(139,92,246,0.18)')
      glow.addColorStop(0.5, 'rgba(139,92,246,0.06)')
      glow.addColorStop(1, 'rgba(139,92,246,0)')

      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // Decorative orbital rings.
      ctx.save()
      ctx.translate(centerX, centerY)

      for (let i = 0; i < 3; i++) {
        ctx.save()

        ctx.rotate(
          i * Math.PI / 3 +
          rotation * 0.15
        )

        ctx.beginPath()

        ctx.ellipse(
          0,
          0,
          radius * 1.65,
          radius * 0.55,
          0,
          0,
          Math.PI * 2
        )

        ctx.strokeStyle =
          i === 1
            ? 'rgba(34,211,238,0.17)'
            : 'rgba(139,92,246,0.23)'

        ctx.lineWidth = 0.8
        ctx.stroke()

        ctx.restore()
      }

      ctx.restore()

      // Project 3D coordinates onto the 2D canvas.
      const angle = rotation + pointer.x
      const tilt = 0.25 + pointer.y

      const projected = points.map((point) => {
        const x =
          point.x * Math.cos(angle) -
          point.z * Math.sin(angle)

        const z =
          point.x * Math.sin(angle) +
          point.z * Math.cos(angle)

        const y =
          point.y * Math.cos(tilt) -
          z * Math.sin(tilt)

        const depth =
          point.y * Math.sin(tilt) +
          z * Math.cos(tilt)

        const perspective = 3 / (3 - depth)

        return {
          x: centerX + x * radius * perspective,
          y: centerY + y * radius * perspective,
          z: depth,
        }
      })

      // Draw the network connections.
      for (const [start, end] of connections) {
        const a = projected[start]
        const b = projected[end]

        const depth = (a.z + b.z + 2) / 4

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)

        ctx.strokeStyle =
          `rgba(139,92,246,${0.08 + depth * 0.35})`

        ctx.lineWidth = 0.7
        ctx.stroke()
      }

      // Render distant particles before closer particles.
      const sorted = projected
        .map((point, index) => ({ ...point, index }))
        .sort((a, b) => a.z - b.z)

      for (const point of sorted) {
        const depth = (point.z + 1) / 2
        const accent = point.index % 9 === 0

        ctx.beginPath()

        ctx.arc(
          point.x,
          point.y,
          0.8 + depth * 1.8,
          0,
          Math.PI * 2
        )

        ctx.fillStyle = accent
          ? `rgba(34,211,238,${0.35 + depth * 0.65})`
          : `rgba(196,181,253,${0.2 + depth * 0.8})`

        ctx.shadowBlur = depth > 0.7 ? 8 : 0
        ctx.shadowColor = accent ? '#22d3ee' : '#8b5cf6'

        ctx.fill()
      }

      ctx.shadowBlur = 0

      if (!motionPreference.matches) {
        animationId = requestAnimationFrame(draw)
      }
    }

    function restartAnimation() {
      cancelAnimationFrame(animationId)
      previousTime = 0

      if (motionPreference.matches) {
        pointer.x = 0
        pointer.y = 0
        draw()
      } else {
        animationId = requestAnimationFrame(draw)
      }
    }

    const observer = new ResizeObserver(() => {
      resize()

      if (motionPreference.matches) {
        draw()
      }
    })

    observer.observe(canvas)

    canvas.addEventListener('pointermove', handlePointer)
    canvas.addEventListener('pointerleave', resetPointer)

    motionPreference.addEventListener(
      'change',
      restartAnimation
    )

    resize()
    restartAnimation()

    // Clean up resources when the component unmounts.
    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()

      canvas.removeEventListener(
        'pointermove',
        handlePointer
      )

      canvas.removeEventListener(
        'pointerleave',
        resetPointer
      )

      motionPreference.removeEventListener(
        'change',
        restartAnimation
      )
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  )
}
