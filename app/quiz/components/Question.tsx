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
      <h2 id={question.id} className="text-lg font-semibold mb-3 text-center">{question.prompt}</h2>
      {question.type === 'mc' && question.choices ? (
        <div className="grid gap-3">
          {question.choices.map((c, i) => {
            const selected = String(i) === value
            return (
              <button
                key={c}
                onClick={() => handleMC(i)}
                className={`w-full p-3 text-left rounded-md border transition-colors focus:outline-none text-sm ${selected ? 'bg-pink-200 border-pink-400' : 'bg-white border-gray-200'}`}
              >
                {c}
              </button>
            )
          })}
        </div>
      ) : (
        // fallback (shouldn't be used since all questions are MC now)
        <div />
      )}
    </section>
  )
}
