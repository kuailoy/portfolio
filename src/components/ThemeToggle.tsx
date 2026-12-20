'use client'

import { useRef } from 'react'
import { THEME_OPTIONS } from '@/lib/theme'

// Props follow docs/design.md §11 ThemeToggle.
interface ThemeToggleProps {
  value: string // current theme id; '' while unknown (before hydration)
  onChange?: (id: string) => void
  options?: Array<{ id: string; label: string }>
  flash?: boolean // e-ink refresh on switch; wired up in step 8
  label?: string
}

export default function ThemeToggle({
  value,
  onChange,
  options = THEME_OPTIONS,
  label = 'Theme',
}: ThemeToggleProps) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const selectedIndex = options.findIndex(option => option.id === value)
  // Roving tabindex: only the selected segment (or the first one) is in the tab order
  const focusableIndex = selectedIndex === -1 ? 0 : selectedIndex

  // Radio-group keyboard pattern: arrow keys move the selection and the focus
  function handleKeyDown(event: React.KeyboardEvent, index: number) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + options.length) % options.length
    buttons.current[next]?.focus()
    onChange?.(options[next].id)
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex gap-0.5 rounded-sm border border-line p-0.5"
    >
      {options.map((option, index) => {
        const checked = index === selectedIndex
        return (
          <button
            key={option.id}
            ref={element => {
              buttons.current[index] = element
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={index === focusableIndex ? 0 : -1}
            onClick={() => onChange?.(option.id)}
            onKeyDown={event => handleKeyDown(event, index)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xs px-2 py-0.5 text-tag transition-[color,background-color] duration-(--dur-fast) ease-out ${
              checked ? 'bg-card-hover text-ink' : 'text-ink-2 hover:text-ink'
            }`}
          >
            {/* Swatch of this theme's accent: a hint only; the label and aria-checked carry the state */}
            <span
              aria-hidden
              className="size-2 rounded-xs"
              style={{ background: `var(--swatch-${option.id})` }}
            />
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
