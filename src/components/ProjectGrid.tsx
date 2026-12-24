import { projectHref, type Project } from '@/lib/projects'
import ProjectCard from './ProjectCard'

// The home card grid. Server-rendered; no filters (dropped in step 3, see docs/design.md local note).
// Columns: 1, then 2 from 768px, 3 from 1280px. The gutter is the page grid's space-6, so the
// columns line up with the sidebar.
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map(project => (
        <ProjectCard
          key={project.slug}
          href={projectHref(project.slug)}
          title={project.title}
          tags={project.tags}
          image={project.image}
          alt={project.alt}
        />
      ))}
    </div>
  )
}
