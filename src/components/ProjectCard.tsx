import Image from 'next/image'
import Link from 'next/link'
import Tag from './Tag'

// Props follow docs/design.md §11 ProjectCard. This is the static version: `poster` (dithered
// image) arrives in step 6; `video`, `specs`, hover motion and the spotlight in step 7;
// `viewTransitionName` in step 10. With `href` the whole card is one link to the detail page.
interface ProjectCardProps {
  title: React.ReactNode
  href?: string
  tags?: string[]
  poster?: string
  image?: string
  video?: string
  alt?: string
  specs?: Array<{ label: string; value: string }>
  viewTransitionName?: string
}

export default function ProjectCard({ title, href, tags = [], image, alt = '' }: ProjectCardProps) {
  const content = (
    <>
      {/* Media: 4:3. Images of other shapes are contained, not cropped, on the card ground */}
      <div className="relative aspect-4/3 overflow-hidden rounded-md">
        {image ? (
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1280px) 360px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        ) : (
          // Placeholder projects have no photo yet; they can't reach production
          <div role="img" aria-label={alt} className="flex size-full items-center justify-center bg-card-hover">
            <span className="text-tag text-ink-2">Photo to come</span>
          </div>
        )}
      </div>

      <h3 className="text-card-title text-ink">{title}</h3>

      {tags.length > 0 && (
        <ul aria-label="Built with" className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <li key={tag} className="flex">
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      )}
    </>
  )

  // No shadow, no border (docs/design.md §11 ProjectCard)
  const className = 'flex flex-col gap-3 rounded-lg bg-card p-3'
  return href ? (
    // Hover / focus fill only for now; lift, spotlight and mini-specs come in step 7
    <Link
      href={href}
      className={`${className} transition-[background-color] duration-(--dur-fast) ease-out hover:bg-card-hover focus-visible:bg-card-hover`}
    >
      {content}
    </Link>
  ) : (
    <article className={className}>{content}</article>
  )
}
