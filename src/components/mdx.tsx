import Image from 'next/image'
import Link from 'next/link'
import type { MDXComponents } from 'mdx/types'
import { Habit, Habits } from './Habits'
import SystemFlow from './SystemFlow'

// Elements and components available in content/projects/*.mdx and content/about.mdx. Sections are `##` headings
// (`heading`, space-16 apart, docs/design.md §5); long-form copy is `body-lg` in ink-2.

interface FigureProps {
  src: string
  alt: string
  width: number
  height: number
  caption?: React.ReactNode
}

// An image in the body. Tall images (phone screenshots) are capped in height, not cropped.
export function Figure({ src, alt, width, height, caption }: FigureProps) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="flex justify-center rounded-md bg-card p-3">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto max-h-[36rem] w-auto max-w-full"
        />
      </div>
      {caption && <figcaption className="text-small text-ink-2">{caption}</figcaption>}
    </figure>
  )
}

// Figures side by side (e.g. three phone screens); one column on small phones
export function Row({ children }: { children: React.ReactNode }) {
  // [&>*]:mt-0 drops the body spacing the MDX Figure wrapper adds, inside the row
  return <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-3 [&>*]:mt-0">{children}</div>
}

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href)

export const mdxComponents: MDXComponents = {
  h2: props => <h2 className="mt-16 text-heading text-ink" {...props} />,
  h3: props => <h3 className="mt-8 text-card-title text-ink" {...props} />,
  p: props => <p className="mt-4 text-body-lg text-ink-2" {...props} />,
  ul: props => <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-body-lg text-ink-2 marker:text-ink-2" {...props} />,
  ol: props => <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-body-lg text-ink-2" {...props} />,
  strong: props => <strong className="font-medium text-ink" {...props} />,
  // Site links (/projects/...) go through next/link; others open in a new tab with ↗
  a: ({ href, children, ...props }) => {
    const className = 'text-accent-text underline underline-offset-4'
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} {...(isExternal(href) && { target: '_blank', rel: 'noopener noreferrer' })} className={className} {...props}>
        {children}
        {isExternal(href) && ' ↗'}
      </a>
    )
  },
  code: props => <code className="rounded-xs bg-card px-1 font-mono text-[0.875em] text-ink" {...props} />,
  pre: props => <pre className="mt-4 overflow-x-auto rounded-md bg-card p-4 text-meta text-ink" {...props} />,
  table: props => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-body" {...props} />
    </div>
  ),
  th: props => <th className="border-b border-line py-2 pr-4 align-bottom text-meta tracking-[0.04em] text-ink-2 uppercase" {...props} />,
  td: props => <td className="border-b border-line py-2 pr-4 align-top text-ink" {...props} />,
  // Components used in the MDX files; spacing comes from the wrapper so they sit like paragraphs
  Figure: props => (
    <div className="mt-8">
      <Figure {...props} />
    </div>
  ),
  Row: props => (
    <div className="mt-8">
      <Row {...props} />
    </div>
  ),
  SystemFlow,
  Habits,
  Habit,
}
