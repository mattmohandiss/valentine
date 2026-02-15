"use client"
import React from 'react'

import type { Question } from '../data/questions'

type Props = {
  question: Question
  value: string
  onChange: (id: string, value: string) => void
  map?: number[]
}

export default function Question({ question, value, onChange, map }: Props) {
  // determine display order (use provided map or default order)
  const displayOrder: number[] = Array.isArray(map) && map.length === (question.choices ?? []).length
    ? map
    : (question.choices ?? []).map((_, i) => i)

  const handleSelect = (originalIndex: number) => {
    onChange(question.id, String(originalIndex))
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
          {displayOrder.map((origIdx) => {
            const label = question.choices![origIdx]
            const selected = typeof value === 'string' && value !== '' && String(origIdx) === value
            return (
              <button
                key={origIdx}
                onClick={() => handleSelect(origIdx)}
                aria-pressed={selected}
                className={`w-full p-3 text-left rounded-md border transition-colors focus:outline-none text-sm ${selected ? 'bg-pink-200 border-pink-400' : 'bg-white border-gray-200'}`}
              >
                {label}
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
