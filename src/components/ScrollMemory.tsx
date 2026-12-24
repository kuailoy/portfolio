'use client'

import { useEffect } from 'react'

// Remembers the scroll position of an element that scrolls by itself (not the window), for this
// browser tab. The home project column is such an element from 1024px, and browsers only restore
// the window's position, so without this "Back" from a detail page would land at the top.
export default function ScrollMemory({ targetId, storageKey }: { targetId: string; storageKey: string }) {
  useEffect(() => {
    const element = document.getElementById(targetId)
    if (!element) return

    const saved = Number(sessionStorage.getItem(storageKey))
    if (saved > 0) element.scrollTop = saved

    let frame = 0
    const save = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => sessionStorage.setItem(storageKey, String(element.scrollTop)))
    }
    element.addEventListener('scroll', save, { passive: true })
    return () => {
      element.removeEventListener('scroll', save)
      cancelAnimationFrame(frame)
    }
  }, [targetId, storageKey])

  return null
}
