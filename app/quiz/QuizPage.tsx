"use client"
import React, { useEffect, useState } from 'react'
import { QUESTIONS } from './data/questions'
import Question from './components/Question'

const STORAGE_KEY = 'valentine-quiz-answers'

export default function QuizPage() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string,string>>({})
  const [finished, setFinished] = useState(false)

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

  if (finished) {
    const total = QUESTIONS.length
    const score = QUESTIONS.reduce((s, q) => s + ((answers[q.id] && Number(answers[q.id]) === Number(q.correct)) ? 1 : 0), 0)
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">❤️</div>
          <div className="text-lg">Thanks, Lauren — you scored {score}/{total}</div>
          <div className="mt-6">
            <button
              onClick={() => { window.location.href = '/valentine' }}
              className="px-5 py-2 rounded-full bg-pink-500 text-white shadow-md"
            >
              Continue
            </button>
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
