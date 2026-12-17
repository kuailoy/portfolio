// Themes shipped in v1. Dark is designed but reserved (docs/design.md §3), so it is not listed.
export const THEME_OPTIONS = [
  { id: 'white', label: 'White' },
  { id: 'paper', label: 'Paper' },
]

export const THEME_IDS = THEME_OPTIONS.map(option => option.id)

// A new key on purpose: the old light/dark switch stored "dark" under next-themes'
// default key ("theme"), which would otherwise load the reserved dark tokens.
export const THEME_STORAGE_KEY = 'eink-theme'
