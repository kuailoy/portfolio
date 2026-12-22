import type { NavLink } from './TopNav'

// Props follow docs/design.md §11 Intro, plus `tagline` for the typing line under the
// headline (a local addition; see docs/redesign-plan.md, step 9).
interface IntroProps {
  title: React.ReactNode
  tagline?: React.ReactNode
  bio?: React.ReactNode
  links?: NavLink[]
  sticky?: boolean
  children?: React.ReactNode // sidebar foot, under a hairline
}

export default function Intro({ title, tagline, bio, links = [], sticky = true, children }: IntroProps) {
  return (
    // `sticky`: from 1024px the page itself doesn't scroll, so the sidebar stays put on its own. It
    // scrolls by itself only if the window is too short for it; -m-1 + p-1 keep focus rings unclipped.
    <aside
      className={`flex flex-col gap-6 ${sticky ? 'scrollbar-quiet lg:-m-1 lg:max-h-[calc(100%+0.5rem)] lg:self-start lg:overflow-y-auto lg:p-1' : ''}`}
    >
      <div className="flex flex-col gap-2">
        {/* The only large text on the home page */}
        <h1 className="text-display-sm text-balance text-ink md:text-display">{title}</h1>
        {/* Kept small so the longest role fits on one line in the narrowest sidebar */}
        {tagline && <p className="text-body-lg text-ink-2">{tagline}</p>}
      </div>

      {bio && <p className="max-w-[38ch] text-body text-ink-2">{bio}</p>}

      {links.length > 0 && (
        <ul className="flex flex-wrap items-center gap-x-2 text-ui">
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
      )}

      {children && <div className="border-t border-line pt-6">{children}</div>}
    </aside>
  )
}
