import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import ContactLinks from '@/components/ContactLinks'
import SpecTable from '@/components/SpecTable'
import Tag from '@/components/Tag'
import ThemeControl from '@/components/ThemeControl'
import TopNav from '@/components/TopNav'
import { mdxComponents } from '@/components/mdx'
import { contactLinks, copyright, instagram, navLinks, owner, photos } from '@/data/site'
import { getAbout } from '@/lib/about'

export function generateMetadata(): Metadata {
  return { title: 'About · Ding Han', description: getAbout().description }
}

// A `rise-in` block's place in the load sequence (globals.css)
const step = (n: number) => ({ '--step': n }) as React.CSSProperties

// About page: not in docs/design.md, so it borrows the detail page's column and type (bg-page,
// max-w-3xl, heading / body-lg). No photo. Order: opening line, contact links + ©, About me,
// How I work, What I'm looking for (the MDX body), Stack, Outside work.
export default function AboutPage() {
  const about = getAbout()

  return (
    <div className="min-h-dvh bg-bg-page">
      <TopNav name={owner} links={navLinks} current="/about">
        <ThemeControl />
      </TopNav>

      <main className="mx-auto max-w-3xl px-6 pt-8 pb-16 lg:pt-12">
        <header className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-meta tracking-[0.04em] text-ink-2 uppercase">About</p>
            <h1 className="text-display-sm text-balance text-ink md:text-display">{about.lead}</h1>
          </div>
          <div className="rise-in flex flex-col gap-2" style={step(1)}>
            <ContactLinks links={contactLinks} />
            <p className="text-small text-ink-2">{copyright}</p>
          </div>
        </header>

        {/* The first section heading sits space-16 below the header, like the others */}
        <div className="rise-in mt-16 [&>:first-child]:mt-0" style={step(2)}>
          <MDXRemote
            source={about.body}
            components={mdxComponents}
            // Our own file: JS expressions are allowed for component props; the dangerous ones stay blocked
            options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        <section aria-labelledby="stack" className="mt-16">
          <h2 id="stack" className="text-heading text-ink">
            Stack
          </h2>
          <div className="mt-6">
            <SpecTable
              rows={about.stack.map(group => ({
                label: group.label,
                value: (
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map(item => (
                      <li key={item} className="flex">
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </div>
        </section>

        <section aria-labelledby="outside-work" className="mt-16">
          <h2 id="outside-work" className="text-heading text-ink">
            Outside work
          </h2>
          <p className="mt-4 text-body-lg text-ink-2">
            I take photographs. Some are on{' '}
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-accent-text underline underline-offset-4">
              Instagram ↗
            </a>
            , and more are at{' '}
            <a href={photos} target="_blank" rel="noopener noreferrer" className="text-accent-text underline underline-offset-4">
              photos.handing.me ↗
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  )
}
