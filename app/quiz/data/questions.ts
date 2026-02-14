export type Question = {
  id: string
  type: "mc" | "fill" | "short"
  prompt: string
  choices?: string[]
  correct?: number | string
  points?: number
}

export const QUESTIONS: Question[] = [
  { id: "q1", type: "mc", prompt: "Where did we first meet?", choices: ["At my apartment", "Coffee shop", "Friend’s party", "That ‘what just happened?’ moment"], correct: 0 },
  { id: "q2", type: "mc", prompt: "What treat do we always reach for together?", choices: ["Stroopwafels", "Ice cream", "Late-night pizza", "Chocolate"], correct: 0 },
  { id: "q3", type: "fill", prompt: "Finish this: 'I love you more than _____.'" },
  { id: "q4", type: "mc", prompt: "Which song feels like 'our' song?", choices: ["In Spite of Ourselves", "Other song A", "Other song B", "We don't need a song"], correct: 0 },
  { id: "q5", type: "mc", prompt: "Which tiny quirk of ours is the funniest?", choices: ["Setting alarms for not-even numbers", "Talking with dramatic voices", "Making up ridiculous scores for everything", "Sneaking dessert"], correct: 0 },
  { id: "q6", type: "mc", prompt: "Which city memory do we keep replaying?", choices: ["Amsterdam", "Place B", "Place C", "Our perfect staycation"], correct: 0 },
  { id: "q7", type: "mc", prompt: "Our most unexpectedly delightful date was:", choices: ["The Happiness Museum", "A random roadside stop", "Mini-golf and fries", "Blanket fort + movie"], correct: 0 },
  { id: "q8", type: "mc", prompt: "Which pet name makes me melt (and laugh)?", choices: ["Ratty-Bo-Peep", "Other nickname", "Babe", "Sweetie"], correct: 0 },
  { id: "q9", type: "short", prompt: "What's the one little thing we do that always turns a bad day around?" },
  { id: "q10", type: "mc", prompt: "If our relationship had one superpower, which would it be?", choices: ["Always pick the best movie", "Pause time for cuddles", "Make chores disappear", "Always find the keys"], correct: 0 },
  { id: "q11", type: "short", prompt: "What's the silliest thing we've done together?" },
  { id: "q12", type: "fill", prompt: "One thing I promise to do for you this year is:" },
]
