import Intro from '@/components/Intro'
import ProjectCard from '@/components/ProjectCard'
import RoleTyper from '@/components/RoleTyper'
import ThemeControl from '@/components/ThemeControl'
import TopNav from '@/components/TopNav'
import { projects } from '@/data/portfolio'
import { bio, contactLinks, headline, navLinks, owner, roles } from '@/data/site'

export default function Home() {
  return (
    <>
      <TopNav name={owner} links={navLinks} current="/">
        <ThemeControl />
      </TopNav>

      {/* Home layout: docs/design.md §5 (local note). One column below 1024px. From 1024px the page is
          an even grid of 3 columns (4 from 1280px) with a space-6 gutter: the sticky sidebar takes one
          column and the project grid the rest, so the sidebar lines up with the card columns. */}
      <div className="mx-auto grid max-w-(--layout-max) grid-cols-1 gap-12 px-6 pt-8 pb-16 lg:grid-cols-3 lg:gap-6 lg:px-8 lg:pt-12 xl:grid-cols-4">
        <Intro
          title={headline}
          tagline={
            <>
              I&apos;m a <RoleTyper roles={roles} />
            </>
          }
          bio={bio}
          links={contactLinks}
        />

        {/* Old project list; replaced by FilterBar + card grid in step 3 */}
        <main id="projects" className="flex min-w-0 flex-col gap-12 lg:col-span-2 xl:col-span-3">
          {projects.map(({ id, ...project }) => (
            <ProjectCard key={id} {...project} />
          ))}
        </main>
      </div>
    </>
  )
}
