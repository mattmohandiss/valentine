"use client"
import React, { useEffect, useRef } from 'react'

export default function Background() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvasEl = ref.current!
    const ctx2 = canvasEl.getContext('2d')!

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    let w = window.innerWidth
    let h = window.innerHeight
    canvasEl.style.width = w + 'px'
    canvasEl.style.height = h + 'px'
    canvasEl.width = Math.floor(w * dpr)
    canvasEl.height = Math.floor(h * dpr)
    // ensure correct scaling for high-DPI displays
    ctx2.setTransform(dpr, 0, 0, dpr, 0, 0)

    const hearts: Array<any> = []

    function rand(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    function makeHeart() {
      const size = rand(12, 36)
      hearts.push({
        x: rand(0, w),
        y: h + size + rand(0, 200),
        vy: -rand(0.3, 1.2),
        vx: rand(-0.3, 0.3),
        s: size,
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.01, 0.01),
        alpha: rand(0.6, 1),
        hue: Math.round(rand(320, 350)),
      })
    }

    for (let i = 0; i < 18; i++) makeHeart()

    function onResize() {
      w = window.innerWidth
      h = window.innerHeight
      canvasEl.style.width = w + 'px'
      canvasEl.style.height = h + 'px'
      canvasEl.width = Math.floor(w * dpr)
      canvasEl.height = Math.floor(h * dpr)
      // reset transform for new size
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    window.addEventListener('resize', onResize)

    function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number, rot = 0) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.scale(size / 24, size / 24)
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.bezierCurveTo(0, -3, -12, -18, -12, -30)
      ctx.bezierCurveTo(-12, -48, 6, -54, 12, -40)
      ctx.bezierCurveTo(18, -54, 42, -48, 36, -30)
      ctx.bezierCurveTo(36, -18, 12, -3, 0, 0)
      ctx.closePath()
      ctx.fillStyle = color
      ctx.shadowColor = color
      ctx.shadowBlur = 8
      ctx.fill()
      ctx.restore()
    }

    let raf = 0
    function render() {
      const ctx = ctx2
      ctx.clearRect(0, 0, w, h)
      // subtle gradient background overlay
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, 'rgba(255,231,241,0.12)')
      g.addColorStop(1, 'rgba(255,245,250,0.08)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      for (let i = hearts.length - 1; i >= 0; i--) {
        const p = hearts[i]
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        p.alpha -= 0.0008

        const color = `hsl(${p.hue}, 85%, 65%)`
        drawHeart(ctx, p.x, p.y, p.s, color, Math.max(0, p.alpha), p.rot)

        if (p.y < -60 || p.alpha <= 0) {
          hearts.splice(i, 1)
          if (Math.random() > 0.2) makeHeart()
        }
      }

      if (hearts.length < 20 && Math.random() > 0.96) makeHeart()
    raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className="bg-canvas fixed inset-0 z-0 pointer-events-none" />
}
