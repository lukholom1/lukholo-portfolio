// TODO: replace these with your real links before deploying
const EMAIL = 'lukholo.m@icloud.com'
const LINKEDIN = 'https://www.linkedin.com/in/lukholo-mabuto-only'
const GITHUB = 'https://github.com/lukholom1'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-full py-16 sm:py-24 lg:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-copper mb-2">
          Contact
        </p>

        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-paper max-w-2xl leading-tight">
          Open to IT roles, freelance builds, and interesting hardware problems.
        </h2>

        <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base text-slate leading-relaxed">
          Currently based in Nelson Mandela Bay, South Africa. Happy to work remote,
          on-site, or hybrid.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">

          <a
            href={`mailto:${EMAIL}`}
            className="text-center font-mono text-xs sm:text-sm uppercase tracking-wider bg-copper text-ink px-6 py-3 hover:bg-amber transition-colors"
          >
            Email me
          </a>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="text-center font-mono text-xs sm:text-sm uppercase tracking-wider border border-slate text-paper px-6 py-3 hover:border-amber hover:text-amber transition-colors"
          >
            LinkedIn
          </a>

          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="text-center font-mono text-xs sm:text-sm uppercase tracking-wider border border-slate text-paper px-6 py-3 hover:border-amber hover:text-amber transition-colors"
          >
            GitHub
          </a>

        </div>
      </div>
    </section>
  )
}