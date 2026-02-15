"use client"
import React, { useEffect, useRef } from 'react'

export default function Confetti({ onDone }: { onDone?: () => void }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    const dpr = Math.max(1, window.devicePixelRatio || 1)
    canvas.width = Math.floor(window.innerWidth * dpr)
    canvas.height = Math.floor(window.innerHeight * dpr)
    canvas.style.width = window.innerWidth + 'px'
    canvas.style.height = window.innerHeight + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const pieces: any[] = []
    const colors = ['#ff6b9f', '#ffd7e6', '#ff9ab5', '#ffc6dd', '#ff4d7a']
    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * -window.innerHeight,
        vx: (Math.random() - 0.5) * 6,
        vy: Math.random() * 6 + 2,
        s: Math.random() * 8 + 4,
        r: Math.random() * Math.PI,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let raf = 0
    let t0 = performance.now()
    function draw() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (const p of pieces) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.08
        p.r += 0.1
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.r)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 1.6)
        ctx.restore()
        if (p.y > window.innerHeight + 50) {
          p.y = -10
          p.x = Math.random() * window.innerWidth
          p.vy = Math.random() * 4 + 2
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    const timer = setTimeout(() => {
      cancelAnimationFrame(raf)
      if (onDone) onDone()
    }, 2600)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return <canvas ref={ref} className="fixed inset-0 pointer-events-none z-40" />
}
