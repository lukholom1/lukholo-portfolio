export default function Layer({
  id,
  index,
  title,
  tagline,
  accent = 'copper',
  projects,
  reverse = false,
}) {
  const accentColor = accent === 'copper' ? '#c97b4a' : '#e8a33d'

  return (
    <section
      id={id}
      className="relative min-h-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="flex items-start gap-4 sm:gap-6 mb-10 sm:mb-12">

          <span
            className="font-[var(--font-display)] text-5xl sm:text-6xl md:text-7xl font-semibold leading-none opacity-20 select-none shrink-0"
            style={{ color: accentColor }}
          >
            {String(index).padStart(2, '0')}
          </span>

          <div className="pt-1 sm:pt-2 min-w-0">

            <p
              className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em]"
              style={{ color: accentColor }}
            >
              Layer {String(index).padStart(2, '0')}
            </p>

            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-semibold text-paper mt-2">
              {title}
            </h2>

            <p className="text-sm sm:text-base text-slate mt-3 max-w-xl leading-relaxed">
              {tagline}
            </p>

          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">

          {projects.map((p) => (
            <article
              key={p.name}
              className="group border border-slate-dim bg-ink-deep/40 p-5 sm:p-6 hover:border-copper/60 transition-colors min-w-0"
            >

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">

                <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-medium text-paper min-w-0">
                  {p.name}
                </h3>

                {p.tag && (
                  <span
                    className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-1 border shrink-0 self-start"
                    style={{
                      color: accentColor,
                      borderColor: accentColor,
                    }}
                  >
                    {p.tag}
                  </span>
                )}

              </div>

              <p className="text-sm text-slate mt-3 leading-relaxed">
                {p.description}
              </p>

              {p.stack && (
                <ul className="flex flex-wrap gap-2 mt-4">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="font-mono text-[10px] uppercase tracking-wide text-slate/80 bg-slate-dim/40 px-2 py-1"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}

            </article>
          ))}

        </div>
      </div>
    </section>
  )
}