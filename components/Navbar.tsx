import React from 'react'
export default function Navbar() {
  return (
    <nav className="w-full border-b border-bird-ring/60 bg-bird-surface/70 backdrop-blur supports-[backdrop-filter]:bg-bird-surface/60">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-bird-pill grid place-items-center text-white font-bold">BI</div>
          <span className="font-bold text-lg">BirdISeeU</span>
          <span className="text-xs text-bird-sub ml-2">Nature has a voice</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-bird-sub">
          <a className="hover:text-bird-text" href="#">Docs</a>
          <a className="hover:text-bird-text" href="#">Protocols</a>
          <a className="hover:text-bird-text" href="#">About</a>
        </div>
        <button className="pill text-bird-sub hover:text-bird-text"><span>💬</span> Chat</button>
      </div>
    </nav>
  )
}
