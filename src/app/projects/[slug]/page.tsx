import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import ProjectPager from '@/components/ProjectPager'
import SpecTable from '@/components/SpecTable'
import Tag from '@/components/Tag'
import ThemeControl from '@/components/ThemeControl'
import TopNav from '@/components/TopNav'
import { mdxComponents } from '@/components/mdx'
import { navLinks, owner } from '@/data/site'
import { getProject, getProjects, projectHref } from '@/lib/projects'

interface PageProps {
  params: Promise<{ slug: string }>
}

// Every project page is built at build time; any other slug is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const found = getProject((await params).slug)
  if (!found) return {}
  return { title: `${found.project.name} · Ding Han`, description: found.project.result ?? found.project.title }
}

const LINK_LABELS = { github: 'GitHub', demo: 'Demo', report: 'Report' } as const

// Detail page: docs/design.md §5, on bg-page. Order: hero, title + result, SpecTable, then the MDX
// sections (Problem, SystemFlow, Hardware, Firmware & software, Results, What went wrong; any that
// a project lacks are simply not written), Links, ProjectPager.
export default async function ProjectPage({ params }: PageProps) {
  const found = getProject((await params).slug)
  if (!found) notFound()
  const { project, prev, next } = found
  const links = (Object.keys(LINK_LABELS) as Array<keyof typeof LINK_LABELS>).filter(key => project.links[key])

  return (
    <div className="min-h-dvh bg-bg-page">
      <TopNav name={owner} links={navLinks}>
        <ThemeControl />
      </TopNav>

      <main className="mx-auto flex max-w-3xl flex-col gap-16 px-6 pt-8 pb-16 lg:pt-12">
        <article className="flex flex-col">
          <Link href="/" className="w-fit text-ui text-ink-2 transition-[color] duration-(--dur-fast) ease-out hover:text-ink">
            ← All projects
          </Link>

          {/* Hero: the card's picture, contained on the card ground like on the home page */}
          <div className="relative mt-6 aspect-4/3 overflow-hidden rounded-lg bg-card">
            {project.image ? (
              <Image src={project.image} alt={project.alt} fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-contain p-3" />
            ) : (
              <div role="img" aria-label={project.alt} className="flex size-full items-center justify-center">
                <span className="text-tag text-ink-2">Photo to come</span>
              </div>
            )}
          </div>

          <header className="mt-8 flex flex-col gap-3">
            <p className="text-meta tracking-[0.04em] text-ink-2 uppercase">{project.name}</p>
            <h1 className="text-display-sm text-balance text-ink">{project.title}</h1>
            {project.result && <p className="text-body-lg text-ink-2">{project.result}</p>}
          </header>

          <div className="mt-8 flex flex-col gap-4">
            <SpecTable rows={project.specs} />
            <ul aria-label="Built with" className="flex flex-wrap gap-2">
              {project.stack.map(item => (
                <li key={item} className="flex">
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>

          {/* The first section heading sits space-16 below the spec table, like the others */}
          <div className="mt-16 [&>:first-child]:mt-0">
            <MDXRemote
              source={project.body}
              components={mdxComponents}
              // Our own files: JS expressions are allowed for component props; the dangerous ones
              // (eval, process, require, ...) stay blocked.
              options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>

          {links.length > 0 && (
            <section aria-labelledby="links" className="mt-16">
              <h2 id="links" className="text-heading text-ink">
                Links
              </h2>
              <ul className="mt-4 flex flex-wrap items-center gap-x-2 text-ui">
                {links.map((key, index) => (
                  <li key={key} className="flex items-center gap-x-2">
                    {index > 0 && (
                      <span aria-hidden className="text-ink-2">
                        ·
                      </span>
                    )}
                    <a href={project.links[key]} target="_blank" rel="noopener noreferrer" className="text-accent-text underline-offset-4 hover:underline">
                      {LINK_LABELS[key]} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <ProjectPager
          prev={prev && { title: prev.title, href: projectHref(prev.slug) }}
          next={next && { title: next.title, href: projectHref(next.slug) }}
        />
      </main>
    </div>
  )
}
