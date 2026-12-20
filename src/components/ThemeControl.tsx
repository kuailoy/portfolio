'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import ThemeToggle from './ThemeToggle'

// Connects ThemeToggle to next-themes, which sets data-theme on <html> and saves the choice.
export default function ThemeControl() {
  const { theme, setTheme } = useTheme()
  // The stored theme is only known on the client; render no selection until mounted
  // so the server HTML and the first client render match.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return <ThemeToggle value={mounted ? (theme ?? '') : ''} onChange={setTheme} />
}
