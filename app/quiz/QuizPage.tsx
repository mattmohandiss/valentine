"use client"
import React, { useEffect, useState } from 'react'
import { QUESTIONS } from './data/questions'
import Question from './components/Question'
import Confetti from './Confetti'

const STORAGE_KEY = 'valentine-quiz-answers'

export default function QuizPage() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string,string>>({})
  const [finished, setFinished] = useState(false)
  const [showValentine, setShowValentine] = useState(false)
  const [valAccepted, setValAccepted] = useState(false)
  const [noVisible, setNoVisible] = useState(true)
  const [noTransform, setNoTransform] = useState('translateX(0px)')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setAnswers(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
  }, [answers])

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

  const q = QUESTIONS[index]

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
              <button
                onClick={() => {
                  // restart quiz
                  setShowValentine(false)
                  setValAccepted(false)
                  restart()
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
        <div className="w-full max-w-md p-6 bg-white/90 rounded-xl text-center shadow-lg relative">
          <h1 className="text-2xl font-semibold mb-6">Will you be my Valentine?</h1>
          <div className="flex items-center justify-center gap-6">
            <button onClick={() => setValAccepted(true)} className="px-6 py-3 bg-pink-500 text-white rounded-full">Yes</button>

            {noVisible && (
              <button
                onMouseEnter={(e) => {
                  // move button randomly within the card width
                  const parent = (e.currentTarget as HTMLElement).closest('.w-full.max-w-md') as HTMLElement | null
                  const bw = parent ? parent.clientWidth : 320
                  const left = Math.max(0, Math.floor(Math.random() * (bw - 120)))
                  setNoTransform(`translateX(${left}px)`)
                  ;(e.currentTarget as HTMLElement).style.transform = `translateX(${left}px)`
                }}
                onClick={() => setNoVisible(false)}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-full transition-transform"
                style={{ transform: noTransform }}
              >
                No
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-pink-50 via-white to-pink-100">
      <div className="w-full max-w-xl p-6 rounded-xl shadow-lg bg-white/70 backdrop-blur-sm">
        <Question question={q} value={answers[q.id] ?? ''} onChange={handleChange} />
      </div>
    </div>
  )
}
