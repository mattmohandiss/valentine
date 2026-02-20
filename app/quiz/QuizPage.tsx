"use client"
import React, { useEffect, useState, useRef } from 'react'
import { QUESTIONS } from './data/questions'
import Question from './components/Question'
import Confetti from './Confetti'

const STORAGE_KEY = 'valentine-quiz-answers'
const MAPS_KEY = 'valentine-quiz-option-maps'

export default function QuizPage() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string,string>>({})
  const [maps, setMaps] = useState<Record<string, number[]>>({})
  const [finished, setFinished] = useState(false)
  const [showValentine, setShowValentine] = useState(false)
  const [valAccepted, setValAccepted] = useState(false)
  const [noVisible, setNoVisible] = useState(true)
  const [noTransform, setNoTransform] = useState('translateX(0px)')
  const noRef = useRef<HTMLButtonElement | null>(null)
  const animRef = useRef({ tx: 0, ty: 0, vx: 0, vy: 0 })
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setAnswers(JSON.parse(saved))

    // load or initialize stable per-session option maps so shuffled order doesn't change on revisit
    const savedMaps = localStorage.getItem(MAPS_KEY)
    if (savedMaps) {
      try {
        setMaps(JSON.parse(savedMaps))
      } catch (e) {
        // fallthrough to generate fresh maps
      }
    } else {
      const nm: Record<string, number[]> = {}
      for (const qq of QUESTIONS) {
        if (!qq.choices) continue
        const arr = qq.choices.map((_, i) => i)
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          const t = arr[i]
          arr[i] = arr[j]
          arr[j] = t
        }
        nm[qq.id] = arr
      }
      setMaps(nm)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
  }, [answers])

  useEffect(() => {
    // persist the generated maps so order is stable across reloads in the same session
    try {
      localStorage.setItem(MAPS_KEY, JSON.stringify(maps))
    } catch (e) {
      // ignore
    }
  }, [maps])

  const handleChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }))
  }

  const next = () => setIndex(i => Math.min(QUESTIONS.length - 1, i + 1))
  const prev = () => setIndex(i => Math.max(0, i - 1))

  const submit = () => setFinished(true)
  const restart = () => {
    setAnswers({})
    setIndex(0)
    setFinished(false)
    localStorage.removeItem(STORAGE_KEY)
  }

  const restartBeforeStart = () => {
    // clear any previous progress and begin
    restart()
    setStarted(true)
  }

  const q = QUESTIONS[index]
  // use the per-session stable map (generated on mount) so revisiting a question preserves order
  const optionMap = maps[q.id]

  // auto-advance when selecting an MC answer; if on the last question, finish
  useEffect(() => {
    const handler = () => {
      setTimeout(() => {
        setIndex(i => {
          if (i >= QUESTIONS.length - 1) {
            setFinished(true)
            return i
          }
          return i + 1
        })
      }, 200)
    }
    window.addEventListener('mc-selected', handler)
    return () => window.removeEventListener('mc-selected', handler)
  }, [])

  // animation loop for evasive No button
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const friction = 0.9
    const maxOffset = 100

    function step() {
      const s = animRef.current
      // apply velocity
      s.tx += s.vx
      s.ty += s.vy

      // clamp
      s.tx = Math.max(-maxOffset, Math.min(maxOffset, s.tx))
      s.ty = Math.max(-maxOffset, Math.min(maxOffset, s.ty))

      // apply to DOM
      if (noRef.current) {
        noRef.current.style.transform = `translate(${s.tx}px, ${s.ty}px)`
      }

      // decay velocities
      s.vx *= friction
      s.vy *= friction

      // small spring back force when near rest (helps settle)
      if (Math.abs(s.vx) < 0.02 && Math.abs(s.vy) < 0.02) {
        s.vx += -s.tx * 0.10
        s.vy += -s.ty * 0.10
      }

      raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (finished && !showValentine) {
    const total = QUESTIONS.length
    const score = QUESTIONS.reduce((s, q) => s + ((answers[q.id] && Number(answers[q.id]) === Number(q.correct)) ? 1 : 0), 0)
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">❤️</div>
          <div className="text-lg">Thanks — you scored {score}/{total}</div>
          <div className="mt-6">
            <button
              onClick={() => setShowValentine(true)}
              className="px-5 py-2 rounded-full bg-pink-500 text-white shadow-md"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    )
  }

    if (showValentine) {
    if (valAccepted) {
      return (
        <div className="relative">
          <Confetti onDone={() => { /* no-op */ }} />
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
            <div className="text-6xl mb-6">YAY!!!</div>
            <div className="note-animate mt-4 mb-6 max-w-md mx-auto text-sm text-gray-700 text-left">
              <p className="note-greeting mb-2">Lauren,</p>
              <p className="note-body">Happy Valentine's day. I love you! You make every day an adventure and I'm so glad to be married to you. From Park City to Copenhagen, I enjoy every moment we get to be together. This is our first Valentine's Day as a married couple and I can't help but feeling so lucky that I am here in this moment with you. You give me the strength to get up every morning and face the day ahead knowing that no matter what happens I get to end it in your arms. I want to give you the world and I promise I will spend the rest of my life trying to make that happen. I can’t wait for everything this life has in store for us.</p>
              <p className="note-sign mt-3">All my love,<br/>Matt</p>
            </div>
              <button
                onClick={() => {
                  // go back to intro landing ('For you my love')
                  restart()
                  setShowValentine(false)
                  setValAccepted(false)
                  setStarted(false)
                }}
                className="px-5 py-3 bg-pink-500 text-white rounded-full"
              >
                Back to start
              </button>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div
          className="w-full max-w-md p-6 rounded-xl text-center relative"
          onMouseMove={(e) => {
            // handle card-level mouse movement for the No-button dodge
            if (!noVisible) return
            if (!noRef.current) return
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

            const btn = noRef.current
            const rect = btn.getBoundingClientRect()
            const cx = rect.left + rect.width / 2
            const cy = rect.top + rect.height / 2
            const dx = (e as React.MouseEvent).clientX - cx
            const dy = (e as React.MouseEvent).clientY - cy
            const dist = Math.hypot(dx, dy)
            const triggerRadius = 120

            const s = animRef.current
            if (dist < triggerRadius) {
              // softer dodge: smaller push and gentler motion
              const strength = (1 - dist / triggerRadius) * 1.0
              const vx = (-dx / Math.max(dist, 8)) * 8 * strength
              const vy = (-dy / Math.max(dist, 8)) * 6 * strength
              s.vx += vx
              s.vy += vy
            } else {
              // gentle return to center (slightly stronger to settle)
              s.vx += -s.tx * 0.10
              s.vy += -s.ty * 0.10
            }
          }}
        >
          <h1 className="text-2xl font-semibold mb-6">Will you be my Valentine?</h1>
          <div className="flex items-center justify-center gap-6">
            <button onClick={() => setValAccepted(true)} className="px-6 py-3 bg-pink-500 text-white rounded-full">Yes</button>

            {noVisible && (
              <button
                ref={noRef}
                onClick={() => {
                  setNoVisible(false)
                  // clear any transform
                  if (noRef.current) noRef.current.style.transform = ''
                }}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-full transition-transform"
                style={{ transform: `translate(${animRef.current.tx}px, ${animRef.current.ty}px)` }}
              >
                No
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-pink-50 via-white to-pink-100">
        <div className="w-full max-w-xl p-8 rounded-2xl shadow-lg bg-transparent text-center">
          <div className="text-6xl mb-2">❤️</div>
          <h1 className="text-3xl font-semibold mb-3">For you my love</h1>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => restartBeforeStart()}
              className="px-6 py-3 bg-pink-500 text-white rounded-full shadow-md"
            >
              Start
            </button>


          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-pink-50 via-white to-pink-100">
      <div className="w-full max-w-xl p-6 rounded-xl shadow-lg bg-transparent">
        <Question question={q} value={answers[q.id] ?? ''} onChange={handleChange} map={optionMap} />
      </div>
    </div>
  )
}
