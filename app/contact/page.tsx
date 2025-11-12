"use client"

import Link from "next/link"

export default function Contact() {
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
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8">CONTACT</h1>
        <div className="max-w-2xl text-center">
          <p className="text-lg text-gray-600 mb-6">Get in touch with us</p>

          <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-4">
            <input type="hidden" name="access_key" value="49f3cd9c-f1de-46ca-add9-a64b9a1f9b3d" />

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500"
              required
            />
            <textarea
              name="message" 
              placeholder="Your Message"
              rows={5}
              className="border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-2 rounded hover:bg-gray-800 transition-all font-medium"
            >
              Send Message
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
