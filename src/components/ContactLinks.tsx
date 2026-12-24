import type { NavLink } from './TopNav'

// Email · GitHub ↗ · LinkedIn ↗, each with its icon. Used in the home sidebar and on the About page.
export default function ContactLinks({ links, className = '' }: { links: NavLink[]; className?: string }) {
  if (links.length === 0) return null
  return (
    <ul className={`flex flex-wrap items-center gap-x-2 text-ui ${className}`}>
      {links.map((link, index) => (
        <li key={link.href} className="flex items-center gap-x-2">
          {index > 0 && (
            <span aria-hidden className="text-ink-2">
              ·
            </span>
          )}
          <a
            href={link.href}
            {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
            className="inline-flex items-center gap-1.5 text-accent-text underline-offset-4 hover:underline"
          >
            {/* Icon takes the link colour (currentColor) and is sized to the 14px label */}
            {link.icon && <link.icon aria-hidden className="size-4 shrink-0" />}
            {link.label}
            {link.external && ' ↗'}
          </a>
        </li>
      ))}
    </ul>
  )
}
