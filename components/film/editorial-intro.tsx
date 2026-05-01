export function EditorialIntro() {
  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <section className="px-8 py-16 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-16 items-start border-b border-ink-4 max-w-screen-xl">
      <div>
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">
          <span className="text-ember">◆</span> {today} · Weekend Edition
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-normal leading-none tracking-tight text-paper">
          A letter from<br />
          <span className="italic">the programmers.</span>
        </h2>
      </div>

      <div className="font-display text-lg md:text-xl leading-relaxed text-paper-2 max-w-2xl pt-0 md:pt-2">
        <p>
          This week we are thinking about <em>slowness</em> — not as absence, but as
          attention. Four of the five features in today's selection run under ninety
          minutes. They do not rush you. They ask you to watch the way a gardener watches
          weather. We think that's worth a Saturday.
        </p>
        <p className="mt-5 font-ui text-sm text-paper-3 not-italic tracking-normal">
          — Ana, Theo &amp; Naledi
        </p>
      </div>
    </section>
  )
}
