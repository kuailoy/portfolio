import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

// Server-only: reads content/projects/*.mdx at build time. The frontmatter is checked here;
// the MDX body is rendered on the detail page (app/projects/[slug]/page.tsx).

const CONTENT_DIR = path.join(process.cwd(), 'content', 'projects')

export interface ProjectLinks {
  github?: string
  demo?: string
  report?: string
}

export interface SpecRow {
  label: string
  value: string
}

export interface Project {
  slug: string // file name without .mdx; the detail page URL is /projects/<slug>
  title: string // story title on the card, the detail page and the pager (docs/design.md §6)
  name: string // product name: image alt, detail page eyebrow and <title>
  order: number // home grid and pager order, ascending
  tags: string[] // exactly three, shown on the card
  stack: string[] // full list, shown on the detail page
  image?: string // original image under public/
  alt: string
  result?: string // one-line measured result under the detail page title
  specs: SpecRow[] // SpecTable rows, in docs/design.md order; rows that can't be filled are left out
  links: ProjectLinks
  placeholder: boolean // true blocks a production build
  body: string // MDX source of the detail page sections
}

export const projectHref = (slug: string) => `/projects/${slug}`

function fail(file: string, message: string): never {
  throw new Error(`content/projects/${file}: ${message}`)
}

function readProject(file: string): Project {
  const { data, content } = matter(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'))

  const text = (key: string): string => {
    const value = data[key]
    if (typeof value !== 'string' || !value.trim()) fail(file, `"${key}" must be a non-empty string`)
    return value.trim()
  }
  const optionalText = (key: string): string | undefined => (data[key] === undefined ? undefined : text(key))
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

  const image = optionalText('image')
  if (image && !image.startsWith('/')) fail(file, '"image" must be a path under public/, starting with /')

  const specs = data.specs ?? []
  const validRow = (row: unknown) =>
    typeof row === 'object' && row !== null &&
    typeof (row as SpecRow).label === 'string' && typeof (row as SpecRow).value === 'string'
  if (!Array.isArray(specs) || !specs.every(validRow)) {
    fail(file, '"specs" must be a list of { label, value } rows')
  }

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
    result: optionalText('result'),
    specs: specs as SpecRow[],
    links: links as ProjectLinks,
    placeholder: data.placeholder === true,
    body: content,
  }
}

// All projects, sorted by `order`. Throws (and so fails the build) on invalid frontmatter and on
// a duplicate `order`. A Vercel production build also fails while any project is a placeholder
// or has no image: those are fine on previews, not on the live site.
export function getProjects(): Project[] {
  const files = fs.readdirSync(CONTENT_DIR).filter(file => file.endsWith('.mdx'))
  const projects = files.map(readProject).sort((a, b) => a.order - b.order)

  projects.forEach((project, index) => {
    const previous = projects[index - 1]
    if (previous && previous.order === project.order) {
      fail(`${project.slug}.mdx`, `"order" ${project.order} is also used by ${previous.slug}.mdx`)
    }
  })

  if (process.env.VERCEL_ENV === 'production') {
    const unfinished = projects
      .filter(project => project.placeholder || !project.image)
      .map(project => `${project.slug} (${project.placeholder ? 'placeholder' : 'no image'})`)
    if (unfinished.length > 0) {
      throw new Error(
        `Unfinished projects can't ship to production: ${unfinished.join(', ')}. ` +
          'Fill them in, add an image and remove "placeholder: true" from their frontmatter.',
      )
    }
  }

  return projects
}

// One project plus its neighbours in home-grid order, for the detail page and its pager
export function getProject(slug: string) {
  const projects = getProjects()
  const index = projects.findIndex(project => project.slug === slug)
  if (index === -1) return undefined
  return { project: projects[index], prev: projects[index - 1], next: projects[index + 1] }
}
