// Props follow docs/design.md §11 SpecTable: a data-sheet list near the top of a detail page.
// Rows are given in spec order; rows that can't be filled are simply left out.
interface SpecTableProps {
  rows: Array<{ label: string; value: React.ReactNode }>
}

export default function SpecTable({ rows }: SpecTableProps) {
  if (rows.length === 0) return null
  return (
    <dl className="border-t border-line">
      {rows.map(row => (
        // Hairline rows, no fills; label column narrows on phones
        <div key={row.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3 md:grid-cols-[10rem_1fr]">
          <dt className="pt-0.5 text-meta tracking-[0.04em] text-ink-2 uppercase">{row.label}</dt>
          <dd className="text-body text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
