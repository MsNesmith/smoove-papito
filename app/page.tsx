"use client"

import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header with Wix-like banner */}
      <div className="border-b border-gray-300 bg-white px-4 py-3">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-2"></div>
        </div>
      </div>

      {/* Main Hero Section */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
        {/* Large Title */}
        <div className="text-center mb-20">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tight mb-16 text-black">
            <a href="tel:+1-855-4PAPITO" className="hover:opacity-75 transition-opacity">
              1-855-4PAPITO
            </a>
          </h1>

          {/* Navigation Links */}
          <nav className="flex flex-col md:flex-row items-center justify-center gap-20 md:gap-32">
            <Link
              href="/shop"
              className="text-3xl md:text-4xl font-normal tracking-wide hover:underline transition-all"
            >
              SHOP
            </Link>
            <Link
              href="/music"
              className="text-3xl md:text-4xl font-normal tracking-wide hover:underline transition-all"
            >
              MUSIC
            </Link>
            <Link
              href="/contact"
              className="text-3xl md:text-4xl font-normal tracking-wide hover:underline transition-all"
            >
              CONTACT
            </Link>
          </nav>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-300 bg-white px-4 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-gray-600">
          <p>© 2025 1-855-4PAPITO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
