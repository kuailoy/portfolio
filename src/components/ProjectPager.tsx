import Link from 'next/link'

// Props follow docs/design.md §11 ProjectPager: previous / next project by story title,
// in home-grid order. Two columns from 768px, stacked below.
interface ProjectPagerProps {
  prev?: { title: React.ReactNode; href: string }
  next?: { title: React.ReactNode; href: string }
}

const linkClass =
  'flex flex-col gap-1 rounded-lg p-4 transition-[background-color] duration-(--dur-fast) ease-out hover:bg-card'

export default function ProjectPager({ prev, next }: ProjectPagerProps) {
  if (!prev && !next) return null
  return (
    <nav aria-label="More projects" className="grid gap-2 border-t border-line pt-6 md:grid-cols-2 md:gap-6">
      {prev ? (
        <Link href={prev.href} className={linkClass}>
          <span className="text-tag text-ink-2">← Previous</span>
          <span className="text-card-title text-ink">{prev.title}</span>
        </Link>
      ) : (
        <span aria-hidden className="hidden md:block" />
      )}
      {next && (
        <Link href={next.href} className={`${linkClass} md:items-end md:text-right`}>
          <span className="text-tag text-ink-2">Next →</span>
          <span className="text-card-title text-ink">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
