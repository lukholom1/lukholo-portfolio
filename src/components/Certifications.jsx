const certifications = [
  {
    name: 'CompTIA A+ / Network+',
    issuer: 'CompTIA',
    status: 'In Progress',
    description: 'IT support and networking certification pathway.',
    link: '',
  },
  {
    name: 'Cisco IT Support',
    issuer: 'Cisco',
    status: 'Completed',
    description: 'IT support and technical troubleshooting training.',
    link: '',
  },
  {
    name: 'Google AI Essentials',
    issuer: 'Google',
    status: 'Completed',
    description: 'Artificial intelligence fundamentals and practical AI usage.',
    link: '',
  },
  {
    name: 'Generative AI Prompt Engineering',
    issuer: 'AI Training',
    status: 'Completed',
    description: 'Prompt engineering and generative AI fundamentals.',
    link: '',
  },
  {
    name: 'Python for Data Science',
    issuer: 'Python',
    status: 'Completed',
    description: 'Python programming and data science fundamentals.',
    link: '',
  },
]

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative min-h-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber mb-2">
          Certifications
        </p>

        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-paper">
          Credentials & Training
        </h2>

        <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate leading-relaxed">
          Professional certifications, technical training, and development
          programmes.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

          {certifications.map((certification) => (
            <article
              key={`${certification.name}-${certification.issuer}`}
              className="group border border-slate-dim bg-ink-deep/40 p-5 sm:p-6 hover:border-copper/60 transition-colors min-w-0"
            >

              <div className="flex items-start justify-between gap-4">

                <div className="min-w-0">

                  <p className="font-mono text-[10px] uppercase tracking-wider text-copper">
                    {certification.issuer}
                  </p>

                  <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-medium text-paper mt-2 leading-tight">
                    {certification.name}
                  </h3>

                </div>

                <span className="font-mono text-[9px] uppercase tracking-wider text-amber shrink-0">
                  {certification.status}
                </span>

              </div>

              <p className="text-sm text-slate mt-4 leading-relaxed">
                {certification.description}
              </p>

              {certification.link && (
                <a
                  href={certification.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-5 font-mono text-[10px] uppercase tracking-wider text-copper hover:text-amber transition-colors"
                >
                  View credential →
                </a>
              )}

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}