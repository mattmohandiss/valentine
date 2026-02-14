"use client"
import QuizPage from "./quiz/QuizPage";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 flex items-center justify-center font-sans p-6">
      <main className="w-full max-w-2xl">
        <QuizPage />
      </main>
    </div>
  )
}
