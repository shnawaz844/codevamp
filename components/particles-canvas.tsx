// Lightweight neon particle background for hero
"use client"

import { useEffect, useRef } from "react"

export default function ParticlesCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    const DPR = Math.min(2, window.devicePixelRatio || 1)
    const resize = () => {
      const { offsetWidth, offsetHeight } = canvas
      canvas.width = Math.max(1, offsetWidth * DPR)
      canvas.height = Math.max(1, offsetHeight * DPR)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(DPR, DPR)
    }
    const onResize = () => resize()
    window.addEventListener("resize", onResize)
    resize()

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }
    const colors = ["rgba(6,182,212,0.9)", "rgba(139,92,246,0.9)"] // cyan, purple
    const particles: P[] = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width * (1 / DPR),
      y: Math.random() * canvas.height * (1 / DPR),
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.8 + 0.6,
      c: colors[Math.floor(Math.random() * colors.length)],
    }))

    function frame() {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      // subtle neon haze
      const g1 = ctx.createRadialGradient(
        w / (2 * DPR),
        h / (3 * DPR),
        20,
        w / (2 * DPR),
        h / (3 * DPR),
        Math.max(w, h) / DPR,
      )
      g1.addColorStop(0, "rgba(6,182,212,0.06)")
      g1.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, w, h)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w / DPR) p.vx *= -1
        if (p.y < 0 || p.y > h / DPR) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.c
        ctx.shadowBlur = 12
        ctx.shadowColor = p.c
        ctx.fill()
        ctx.shadowBlur = 0
      })

      // soft link lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i],
            b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < 90) {
            ctx.strokeStyle = "rgba(148,163,184,0.08)"
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div className="absolute inset-0">
      <canvas ref={ref} className="h-full w-full" aria-hidden />
    </div>
  )
}
