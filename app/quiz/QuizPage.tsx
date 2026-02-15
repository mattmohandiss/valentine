"use client"
import React, { useEffect, useState } from 'react'
import { QUESTIONS } from './data/questions'
import Question from './components/Question'
import Results from './components/Results'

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

  if (finished) return <Results questions={QUESTIONS} answers={answers} onRestart={restart} />

  const q = QUESTIONS[index]

  // auto-advance when selecting an MC answer
  useEffect(() => {
    // noop - handled per-answer in Question if desired
  }, [])

  useEffect(() => {
    const handler = () => {
      // small delay so the UI updates before advancing
      setTimeout(() => {
        setIndex(i => Math.min(QUESTIONS.length - 1, i + 1))
      }, 220)
    }
    window.addEventListener('mc-selected', handler)
    return () => window.removeEventListener('mc-selected', handler)
  }, [])

  return (
    <div className="quiz-root bg-white p-6 rounded-xl shadow-lg">
      <header className="mb-4">
        <h1 className="text-3xl font-bold">Valentine's Quiz</h1>
        <p className="text-sm text-gray-600">Sweet, a little funny, all about us.</p>
      </header>

      <div className="mb-4">
        <div className="text-sm mb-2">Question {index + 1} / {QUESTIONS.length}</div>
        <Question question={q} value={answers[q.id] ?? ''} onChange={handleChange} />
      </div>

      <footer className="flex items-center justify-between">
        <div className="flex gap-2">
          <button onClick={prev} disabled={index === 0} className="px-3 py-2 rounded border">Prev</button>
          {index < QUESTIONS.length - 1 ? (
            <button onClick={next} className="px-3 py-2 rounded bg-pink-100">Next</button>
          ) : (
            <button onClick={submit} className="px-3 py-2 rounded bg-pink-500 text-white">Submit</button>
          )}
        </div>

        <div className="text-sm text-gray-500">
          <button onClick={() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); alert('Saved!') }} className="underline">Save</button>
          <button onClick={restart} className="ml-3 underline">Clear</button>
        </div>
      </footer>
    </div>
  )
}
