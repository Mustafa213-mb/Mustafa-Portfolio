export default function Timeline({ items, render }) {
  return (
    <div className="relative mt-16 md:mt-20">
      <div
        className="timeline-line pointer-events-none absolute bottom-0 left-0 top-0 w-px origin-top bg-accent"
        aria-hidden="true"
      />
      <ol className="border-l border-white/10">
        {items.map((item) => (
          <li key={item.id} className="relative pb-14 pl-8 last:pb-0 md:pl-14" data-reveal>
            <span
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-ink ring-2 ring-accent"
              aria-hidden="true"
            />
            {render(item)}
          </li>
        ))}
      </ol>
    </div>
  )
}
