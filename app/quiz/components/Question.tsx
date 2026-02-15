"use client"
import React from 'react'

import type { Question } from '../data/questions'

type Props = {
  question: Question
  value: string
  onChange: (id: string, value: string) => void
}

export default function Question({ question, value, onChange }: Props) {
  const handleMC = (idx: number) => {
    onChange(question.id, String(idx))
    // auto-advance after a short delay so the choice registers visually
    const el = document.getElementById(question.id)
    if (el) el.focus()
    const ev = new CustomEvent('mc-selected')
    window.dispatchEvent(ev)
  }

  return (
    <section aria-labelledby={question.id} className="quiz-question">
      <h2 id={question.id} className="text-lg font-semibold mb-3">{question.prompt}</h2>
      {question.type === 'mc' && question.choices ? (
        <div className="grid gap-3">
          {question.choices.map((c, i) => {
            const selected = String(i) === value
            return (
              <button
                key={c}
                onClick={() => handleMC(i)}
                className={`p-3 text-left rounded-md border transition-colors focus:outline-none ${selected ? 'bg-pink-200 border-pink-400' : 'bg-white border-gray-200'}`}
              >
                {c}
              </button>
            )
          })}
        </div>
      ) : question.type === 'fill' ? (
        <input
          className="w-full p-3 rounded-md border border-gray-200"
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          placeholder="Write something sweet..."
        />
      ) : (
        <textarea
          className="w-full p-3 rounded-md border border-gray-200"
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          placeholder="A short memory or line..."
        />
      )}
    </section>
  )
}
