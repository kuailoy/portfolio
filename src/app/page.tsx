import Intro from '@/components/Intro'
import ProjectGrid from '@/components/ProjectGrid'
import RoleTyper from '@/components/RoleTyper'
import ScrollMemory from '@/components/ScrollMemory'
import ThemeControl from '@/components/ThemeControl'
import TopNav from '@/components/TopNav'
import { getProjects } from '@/lib/projects'
import { bio, contactLinks, headline, navLinks, owner, roles } from '@/data/site'

export default function Home() {
  // Throws, and so fails the build, on invalid project frontmatter (see lib/projects.ts)
  const projects = getProjects()

  return (
    // From 1024px the page is one viewport tall and doesn't scroll: the header and sidebar stay put
    // and only the project column scrolls (docs/design.md local note). Below that, the page scrolls.
    <div className="flex flex-col lg:h-dvh lg:overflow-hidden">
      <TopNav name={owner} links={navLinks} current="/">
        <ThemeControl />
      </TopNav>

      {/* Home layout: docs/design.md §5 (local note). One column below 1024px. From 1024px the page is
          an even grid of 3 columns (4 from 1280px) with a space-6 gutter: the sidebar takes one column
          and the project grid the rest, so the sidebar lines up with the card columns. The single row
          fills the height left under the header. */}
      <div className="mx-auto grid w-full max-w-(--layout-max) grid-cols-1 gap-12 px-6 pt-8 pb-16 lg:min-h-0 lg:flex-1 lg:grid-cols-3 lg:grid-rows-[minmax(0,1fr)] lg:gap-6 lg:px-8 lg:pt-12 lg:pb-0 xl:grid-cols-4">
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

        {/* The scroll area. It reaches into the page's right padding (-mr-8 + pr-8), so a visible
            scrollbar sits at the page edge like a normal page scrollbar, not beside the cards.
            -m-1 + p-1 on the other sides keep the focus ring (2px + 2px offset) of edge items
            unclipped; pb-16 leaves room under the last row. */}
        <main
          id="projects"
          className="scrollbar-quiet min-w-0 lg:col-span-2 lg:-my-1 lg:-mr-8 lg:-ml-1 lg:overflow-y-auto lg:overscroll-contain lg:pt-1 lg:pr-8 lg:pb-16 lg:pl-1 xl:col-span-3"
        >
          <h2 className="sr-only">Projects</h2>
          <ProjectGrid projects={projects} />
          <ScrollMemory targetId="projects" storageKey="home-projects-scroll" />
        </main>
      </div>
    </div>
  )
}
