// Props follow docs/design.md §11 Tag. A label only: not a button, link or filter.
// The square brackets come from CSS, so the text stays clean for screen readers and copying.
interface TagProps {
  children: React.ReactNode
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="inline-block rounded-xs border border-line px-1 py-0.5 text-tag text-ink-2 before:content-['['] after:content-[']']">
      {children}
    </span>
  )
}
