import { useEffect, useState } from 'react'

// Add, remove, or edit certifications here. Each one links to its PDF in
// /public/certificates — drop a new file there and reference it as file.
const certifications = [
  { name: 'IT Support Technician',
   issuer: 'Alison',
   date: 'Mar 2026'
  },
  { name: 'AI Bootcamp',
   issuer: 'CAPACITI',
   date: 'Jun 2026'
  },
  { name: 'Google AI Essentials Specialization',
   issuer: 'Google · Coursera',
   date: 'May 2026'
  },
  { name: 'Workplace Conflict Management',
   issuer: 'TIPP Academy',
   date: '2025'
  },
  {
    name: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM · Coursera',
    date: 'May 2026',
    file: '/certificates/generative-ai-prompt-engineering-basics.pdf',
  },
  {
    name: 'AI For Everyone',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'May 2026',
    file: '/certificates/ai-for-everyone.pdf',
  },
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud · Coursera',
    date: 'May 2026',
    file: '/certificates/introduction-to-generative-ai.pdf',
  },
  {
    name: 'AI Essentials',
    issuer: 'Intel · Coursera',
    date: 'May 2026',
    file: '/certificates/ai-essentials.pdf',
  },
  {
    name: 'Generative AI with Large Language Models',
    issuer: 'DeepLearning.AI & AWS · Coursera',
    date: 'May 2026',
    file: '/certificates/generative-ai-large-language-models.pdf',
  },
  {
    name: 'AI Foundations: Prompt Engineering with ChatGPT',
    issuer: 'Arizona State University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/ai-foundations-prompt-engineering-chatgpt.pdf',
  },
  {
    name: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    date: 'Jun 2026',
    file: '/certificates/it-customer-support-basics-cisco.pdf',
  },
  {
    name: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/supervised-machine-learning.pdf',
  },
  {
    name: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM · Coursera',
    date: 'Jun 2026',
    file: '/certificates/introduction-to-ai.pdf',
  },
  {
    name: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    date: 'Jun 2026',
    file: '/certificates/python-for-data-science-ai-development.pdf',
  },
  {
    name: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/advanced-learning-algorithms.pdf',
  },
  {
    name: 'Unsupervised Learning, Recommenders, Reinforcement Learning',
    issuer: 'DeepLearning.AI & Stanford University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/unsupervised-learning.pdf',
  },
  {
    name: 'Introduction to Responsible AI',
    issuer: 'Google Cloud · Coursera',
    date: 'Jun 2026',
    file: '/certificates/introduction-to-responsible-ai.pdf',
  },
  {
    name: 'Trustworthy AI: Managing Bias, Ethics, and Accountability',
    issuer: 'Johns Hopkins University · Coursera',
    date: 'Jun 2026',
    file: '/certificates/trustworthy-ai.pdf',
  },
]

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null)

  useEffect(() => {
    if (!activeCert) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveCert(null)
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeCert])

  return (
    <section id="certifications" className="relative min-h-full py-16 sm:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-copper mb-2">Certifications</p>
        <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-semibold text-paper mb-8 sm:mb-12">
          Credentials backing up the stack
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {certifications.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setActiveCert(c)}
              className="group text-left block border border-slate-dim bg-ink-deep/40 p-5 hover:border-copper/60 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-[var(--font-display)] text-base sm:text-lg font-medium text-paper leading-snug group-hover:text-amber transition-colors">
                  {c.name}
                </h3>
                <span className="shrink-0 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-1 border text-amber border-amber">
                  {c.date}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-slate uppercase tracking-wide">{c.issuer}</p>
              <p className="mt-3 font-mono text-[10px] text-copper opacity-0 group-hover:opacity-100 transition-opacity">
                {c.file ? 'View certificate →' : 'Certificate on request'}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate viewer modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[150] bg-ink/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full h-full sm:max-w-4xl sm:h-[90vh] bg-ink-deep border border-slate-dim shadow-[0_10px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="shrink-0 border-b border-slate-dim px-4 sm:px-5 py-3 flex items-center justify-between gap-4 bg-ink-deep">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper truncate">
                  {activeCert.issuer}
                </p>
                <p className="font-[var(--font-display)] text-sm sm:text-base text-paper mt-0.5 truncate">
                  {activeCert.name}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeCert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[10px] uppercase tracking-wider border border-slate-dim text-slate px-3 py-1.5 hover:border-amber hover:text-amber transition-colors hidden sm:inline-block"
                >
                  Open in new tab
                </a>
                <button
                  type="button"
                  onClick={() => c.file && setActiveCert(c)}
                  aria-label="Close certificate viewer"
                  className="font-mono text-sm text-slate hover:text-amber transition-colors px-2 py-1"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 bg-ink">
              <object
                data={activeCert.file}
                type="application/pdf"
                className="w-full h-full"
                aria-label={activeCert.name}
              >
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 px-6 text-center">
                  <p className="font-mono text-xs text-slate">
                    Your browser can't preview this PDF inline.
                  </p>
                  <a
                    href={activeCert.file}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-wider bg-copper text-ink px-5 py-2.5 hover:bg-amber transition-colors"
                  >
                    Open certificate
                  </a>
                </div>
              </object>
            </div>

            <div className="shrink-0 sm:hidden border-t border-slate-dim px-4 py-3">
              <a
                href={activeCert.file}
                target="_blank"
                rel="noreferrer"
                className="block text-center font-mono text-[10px] uppercase tracking-wider border border-slate-dim text-slate px-3 py-2 hover:border-amber hover:text-amber transition-colors"
              >
                Open in new tab
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
