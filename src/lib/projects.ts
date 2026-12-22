import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

// Server-only: reads content/projects/*.mdx at build time. The MDX body is rendered on the
// detail page (step 4); this module only reads and checks the frontmatter.

const CONTENT_DIR = path.join(process.cwd(), 'content', 'projects')

export interface ProjectLinks {
  github?: string
  demo?: string
  report?: string
}

export interface Project {
  slug: string // file name without .mdx; the detail page URL is /projects/<slug>
  title: string // story title on the card (docs/design.md §6)
  name: string // product name: image alt and detail page, never above the card title
  order: number // home grid and pager order, ascending
  tags: string[] // exactly three, shown on the card
  stack: string[] // full list, shown on the detail page
  image?: string // original image under public/
  alt: string
  links: ProjectLinks
  placeholder: boolean // true blocks a production build
}

function fail(file: string, message: string): never {
  throw new Error(`content/projects/${file}: ${message}`)
}

function readProject(file: string): Project {
  const { data } = matter(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'))

  const text = (key: string): string => {
    const value = data[key]
    if (typeof value !== 'string' || !value.trim()) fail(file, `"${key}" must be a non-empty string`)
    return value.trim()
  }
  const list = (key: string): string[] => {
    const value = data[key]
    if (!Array.isArray(value) || !value.every(item => typeof item === 'string' && item.trim())) {
      fail(file, `"${key}" must be a list of non-empty strings`)
    }
    return value.map((item: string) => item.trim())
  }

  const tags = list('tags')
  if (tags.length !== 3) fail(file, `cards need exactly 3 tags, found ${tags.length}`)

  if (typeof data.order !== 'number') fail(file, '"order" must be a number')

  const image = data.image === undefined ? undefined : text('image')
  if (image && !image.startsWith('/')) fail(file, '"image" must be a path under public/, starting with /')

  const links = data.links ?? {}
  if (typeof links !== 'object' || !Object.values(links).every(url => typeof url === 'string')) {
    fail(file, '"links" must map names (github, demo, report) to URLs')
  }

  return {
    slug: file.replace(/\.mdx$/, ''),
    title: text('title'),
    name: text('name'),
    order: data.order,
    tags,
    stack: list('stack'),
    image,
    alt: text('alt'),
    links: links as ProjectLinks,
    placeholder: data.placeholder === true,
  }
}

// All projects, sorted by `order`. Throws (and so fails the build) on invalid frontmatter,
// on a duplicate `order`, and on placeholders in a Vercel production build.
export function getProjects(): Project[] {
  const files = fs.readdirSync(CONTENT_DIR).filter(file => file.endsWith('.mdx'))
  const projects = files.map(readProject).sort((a, b) => a.order - b.order)

  projects.forEach((project, index) => {
    const previous = projects[index - 1]
    if (previous && previous.order === project.order) {
      fail(`${project.slug}.mdx`, `"order" ${project.order} is also used by ${previous.slug}.mdx`)
    }
  })

  const placeholders = projects.filter(project => project.placeholder)
  if (process.env.VERCEL_ENV === 'production' && placeholders.length > 0) {
    throw new Error(
      `Placeholder projects can't ship to production: ${placeholders.map(p => p.slug).join(', ')}. ` +
        'Fill them in and remove "placeholder: true" from their frontmatter.',
    )
  }

  return projects
}
