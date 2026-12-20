import Link from 'next/link'
import type { IconType } from 'react-icons'

export interface NavLink {
  label: string
  href: string
  external?: boolean
  icon?: IconType // shown before the label; only used by the sidebar contact links
}

// Props follow docs/design.md §11 TopNav.
interface TopNavProps {
  name: React.ReactNode
  homeHref?: string
  links?: NavLink[]
  current?: string // href or label of the current page
  children?: React.ReactNode // usually the theme toggle
}

export default function TopNav({ name, homeHref = '/', links = [], current, children }: TopNavProps) {
  return (
    <header>
      {/* No hairline: whitespace separates the header (local note in docs/design.md).
          Side padding matches the page layout. Below 768px the links and toggle wrap under the name. */}
      <div className="mx-auto flex min-h-14 max-w-(--layout-max) flex-col gap-2 px-6 py-4 md:flex-row md:items-center md:justify-between md:py-6 lg:px-8">
        <Link href={homeHref} className="w-fit text-body font-semibold text-ink">
          {name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {links.length > 0 && (
            <ul className="flex flex-wrap items-center gap-x-2 text-ui">
              {links.map((link, index) => {
                const isCurrent = current === link.href || current === link.label
                return (
                  <li key={link.href} className="flex items-center gap-x-2">
                    {index > 0 && (
                      <span aria-hidden className="text-ink-2">
                        ·
                      </span>
                    )}
                    <Link
                      href={link.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className={`transition-[color,background-color] duration-(--dur-fast) ease-out ${
                        isCurrent ? 'text-ink' : 'text-ink-2 hover:text-ink'
                      }`}
                    >
                      {link.label}
                      {link.external && ' ↗'}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
          {children}
        </nav>
      </div>
    </header>
  )
}
