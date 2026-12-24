// Props follow docs/design.md §11 SystemFlow: the architecture strip on a detail page.
// Static version: the moving packets (`animate`) are not built yet. Horizontal from 560px of
// container width, vertical below (a container query, so it works in any column).
interface SystemFlowProps {
  nodes: Array<{
    label: string
    detail?: string
    via?: string // protocol on the link INTO this node, e.g. "MQTT"
  }>
  caption?: React.ReactNode
  animate?: boolean
  label?: string
}

export default function SystemFlow({ nodes, caption, label = 'System flow' }: SystemFlowProps) {
  return (
    <figure className="@container my-8">
      <ol aria-label={label} className="flex flex-col @[560px]:flex-row @[560px]:items-stretch">
        {nodes.map((node, index) => (
          <li key={node.label} className="flex flex-col @[560px]:flex-1 @[560px]:flex-row">
            {index > 0 && (
              // The link: a 1px ink-2 line with the protocol in mono beside (vertical) or above (horizontal)
              <div className="flex items-center gap-3 py-1 pl-6 @[560px]:min-w-16 @[560px]:flex-col @[560px]:justify-center @[560px]:gap-1 @[560px]:px-2 @[560px]:py-0">
                <span aria-hidden className="h-6 w-px bg-ink-2 @[560px]:order-2 @[560px]:h-px @[560px]:w-full" />
                {node.via ? (
                  <span className="text-tag text-ink-2">
                    <span className="sr-only">via </span>
                    {node.via}
                  </span>
                ) : (
                  <span className="sr-only">then</span>
                )}
              </div>
            )}
            <div className="flex flex-col gap-1 rounded-md bg-card p-4 @[560px]:flex-1">
              <span className="text-ui text-ink">{node.label}</span>
              {node.detail && <span className="text-tag text-ink-2">{node.detail}</span>}
            </div>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-3 text-small text-ink-2">{caption}</figcaption>}
    </figure>
  )
}
