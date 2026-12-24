import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

// Server-only: reads content/about.mdx at build time. The frontmatter holds what the page lays out
// itself (the opening line and the Stack groups); the MDX body holds the prose sections.

const FILE = path.join(process.cwd(), 'content', 'about.mdx')

export interface StackGroup {
  label: string
  items: string[]
}

export interface About {
  lead: string // the opening line, the page's h1
  description: string // <meta name="description">
  stack: StackGroup[]
  body: string // MDX source: About me, How I work, What I'm looking for
}

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

// Throws, and so fails the build, on invalid frontmatter
export function getAbout(): About {
  const { data, content } = matter(fs.readFileSync(FILE, 'utf8'))
  const fail = (message: string): never => {
    throw new Error(`content/about.mdx: ${message}`)
  }

  if (!isText(data.lead)) fail('`lead` is required')
  if (!isText(data.description)) fail('`description` is required')
  if (!Array.isArray(data.stack)) fail('`stack` must be a list of { label, items }')
  const stack = (data.stack as unknown[]).map((group, index) => {
    const { label, items } = (group ?? {}) as Record<string, unknown>
    if (!isText(label) || !Array.isArray(items) || items.length === 0 || !items.every(isText)) {
      fail(`stack[${index}] needs a label and a non-empty list of items`)
    }
    return { label: label as string, items: items as string[] }
  })

  return { lead: data.lead, description: data.description, stack, body: content }
}
