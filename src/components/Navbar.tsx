"use client"

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  // The stored theme is only known on the client; render no selection until mounted
  // so the server HTML and the first client render match.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <nav className="flex items-center gap-6 p-4">
      <a href="#about" className="hover-underline-center">
        About
      </a>
      <a href="#projects" className="hover-underline-center">
        Projects
      </a>
      <ThemeToggle value={mounted ? (theme ?? '') : ''} onChange={setTheme} />
    </nav>
  )
}
