"use client"
import React from 'react'
import type { Question } from '../data/questions'

type Props = {
  questions: Question[]
  answers: Record<string, string>
  onRestart: () => void
}

function score(questions: Question[], answers: Record<string,string>) {
  let total = 0
  for (const q of questions) {
    const a = answers[q.id]
    if (q.type === 'mc') {
      if (typeof q.correct === 'number' && Number(a) === q.correct) total += (q.points ?? 1)
    } else {
      if (!a || a.trim() === '') continue
      total += 1
      if (typeof q.correct === 'string' && a.toLowerCase().includes(q.correct.toLowerCase())) total += 1
    }
  }
  return total
}

export default function Results({ questions, answers, onRestart }: Props) {
  const total = score(questions, answers)
  const max = questions.reduce((s, q) => s + (q.points ?? (q.type === 'mc' ? 1 : 2)), 0)

  let title = ''
  if (total <= 6) title = 'Still Learning'
  else if (total <= 11) title = 'Truly Cherished'
  else title = 'Valentine VIP'

  return (
    <div className="results-card p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="mb-4">You scored {total} out of {max}.</p>
      <div className="mb-4">
        {total <= 6 && <p>Plan a fun memory-making date — breakfast in bed is on the table.</p>}
        {total > 6 && total <= 11 && <p>You know the little things — movie night + stroopwafels.</p>}
        {total > 11 && <p>You're in my favorite chapters — expect a special surprise.</p>}
      </div>

      <div className="flex gap-3">
        <button onClick={onRestart} className="px-4 py-2 rounded bg-pink-500 text-white">Restart</button>
      </div>
    </div>
  )
}
