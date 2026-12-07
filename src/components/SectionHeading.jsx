export default function SectionHeading({ id, index, kicker, title, children }) {
  return (
    <div className="max-w-3xl" data-reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        {index}
        <span className="mx-2 text-faint">/</span>
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-5 text-[clamp(2.3rem,5vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-paper"
      >
        {title}
      </h2>
      {children ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-mute md:text-lg">{children}</p>
      ) : null}
    </div>
  )
}
