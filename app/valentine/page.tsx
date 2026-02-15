"use client"
import React, { useState } from 'react'
import Link from 'next/link'

export default function Valentine() {
  const [noVisible, setNoVisible] = useState(true)
  const [noPos, setNoPos] = useState<{left:number, top:number}>({left: 0, top: 0})
  const [accepted, setAccepted] = useState(false)

  if (accepted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-6">YAY!!!</div>
          <Link href="/">
            <a className="px-5 py-3 bg-pink-500 text-white rounded-full">Back to start</a>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white/90 rounded-xl text-center shadow-lg relative">
        <h1 className="text-2xl font-semibold mb-6">Will you be my Valentine?</h1>
        <div className="flex items-center justify-center gap-6">
          <button onClick={() => setAccepted(true)} className="px-6 py-3 bg-pink-500 text-white rounded-full">Yes</button>

          {noVisible && (
            <button
              onMouseEnter={(e) => {
                // move the button randomly within the card bounds
                const parent = (e.currentTarget as HTMLElement).closest('.w-full.max-w-md') as HTMLElement | null
                const bw = parent ? parent.clientWidth : 320
                const left = Math.max(0, Math.floor(Math.random() * (bw - 120)))
                ;(e.currentTarget as HTMLElement).style.transform = `translateX(${left}px)`
              }}
              onClick={() => setNoVisible(false)}
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-full transition-transform"
            >
              No
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
