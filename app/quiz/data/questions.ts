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
    prompt: "Where did I first meet you (when a quick treasurer handoff turned into a plan)?",
    choices: [
      'Theta Tau (UTK) — the treasurer handoff that turned chatty',
      'Smoothie King (first-date vibes)',
      'A lecture where everyone took notes but not us',
      'An online engineering group chat'
    ],
    correct: 0,
  },

  {
    id: 'q2',
    type: 'mc',
    prompt: "What tiny topic did I bring up that led to our many adventures?",
    choices: [
      'National parks & getting outside',
      'The one perfect spreadsheet template',
      'Whether pineapple belongs on pizza',
      'Which ski jacket signals elite status'
    ],
    correct: 0,
  },

  {
    id: 'q3',
    type: 'mc',
    prompt: "Which trip had the long car ride where we just clicked?",
    choices: [
      'Snowshoe, WV — the car ride that clicked',
      'Park City, UT — ski-lift confessions',
      'A Raleigh food-truck crawl gone wild',
      'A ten-minute walk that felt like a rom-com'
    ],
    correct: 0,
  },

  {
    id: 'q4',
    type: 'mc',
    prompt: "What did I insist you try at Smoothie King (that became legendary)?",
    choices: [
      'Banana Boat — the legend',
      'The green mystery',
      'Berry Blast with extra drama',
      'The protein surprise'
    ],
    correct: 0,
  },

  {
    id: 'q5',
    type: 'mc',
    prompt: "Where did I propose to you — hurricane-adjacent romance included?",
    choices: [
      'Grove Park Inn (Asheville) — that dramatic proposal',
      'On a mountain trail with perfect views',
      'At home with Ollie acting like ring security',
      'At a restaurant with questionable lighting'
    ],
    correct: 0,
  },
]
