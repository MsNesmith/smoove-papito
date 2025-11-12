"use client"

import Link from "next/link"

export default function Music() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header with Back Link */}
      <div className="border-b border-gray-300 bg-white px-4 py-3">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8">MUSIC</h1>
        <p className="text-lg text-gray-600 max-w-2xl text-center">
          Coming soon - Listen to exclusive tracks and albums
        </p>
      </main>
    </div>
  )
}
