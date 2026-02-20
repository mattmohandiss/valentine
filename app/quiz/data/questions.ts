export type Question = {
  id: string
  type: "mc" | "fill" | "short"
  prompt: string
  choices?: string[]
  correct?: number | string
  points?: number
}

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: 'mc',
    prompt: "Where did we first meet?",
    choices: [
      'Theta Tau',
      'Under a bridge',
      'A lecture where everyone took notes but not us',
      'An online engineering group chat'
    ],
    correct: 0,
  },

  {
    id: 'q2',
    type: 'mc',
    prompt: "What did I bring up that led to our many adventures?",
    choices: [
      'National parks',
      'Computers',
      'Whether pineapple belongs on pizza',
      'Which ski jacket signals elite status'
    ],
    correct: 0,
  },

  {
    id: 'q3',
    type: 'mc',
    prompt: "What do I love most about you?",
    choices: [
      'Your ability to care for those you love',
      'Your work ethic',
      'Your body',
      'The way you fall asleep on the couch'
    ],
    correct: 0,
  },

  {
    id: 'q4',
    type: 'mc',
    prompt: "What did I insist you try at Smoothie King?",
    choices: [
      'Banana Boat',
      'Green Mystery',
      'Peanutbutter with extra Ew',
      'The Protein Surprise'
    ],
    correct: 0,
  },

  {
    id: 'q5',
    type: 'mc',
    prompt: "Where did I propose to you?",
    choices: [
      'Grove Park Inn',
      'The moon',
      'A cave',
      'During a Tsunami'
    ],
    correct: 0,
  },
]
