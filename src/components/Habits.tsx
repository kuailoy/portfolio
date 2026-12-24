// "How I work" on the About page: a numbered list of short headed items (01, 02, ...).
// The numbers are a CSS counter, so the MDX stays plain. Each row's hairline draws itself in as the
// row scrolls into view (`habit-line` / `habit-body` in globals.css, local note in docs/design.md §8).

export function Habits({ children }: { children: React.ReactNode }) {
  return <ol className="mt-6 [counter-reset:habit]">{children}</ol>
}

export function Habit({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="habit-row group relative grid grid-cols-[2.5rem_1fr] gap-x-4 py-6 [counter-increment:habit] md:grid-cols-[3.5rem_1fr]">
      <span aria-hidden className="habit-line absolute inset-x-0 top-0 h-px bg-line" />
      <span
        aria-hidden
        className="pt-1 font-mono text-meta text-ink-2 transition-[color] duration-(--dur-fast) ease-out before:content-[counter(habit,decimal-leading-zero)] group-hover:text-accent-text"
      />
      <div className="habit-body flex flex-col gap-2">
        <h3 className="text-card-title text-ink">{title}</h3>
        <p className="text-body-lg text-ink-2">{children}</p>
      </div>
    </li>
  )
}
