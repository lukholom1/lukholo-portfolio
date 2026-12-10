
import { useState } from 'react'

// Origin log: A career built on curiosity, experimentation and solving problems.
const entries = [
  {
    when: 'Grade 8',
    tag: 'origin',
    q: 'It started with a game. It became an obsession.',
    a: 'GTA was running on the family PC, but not quite the way I wanted it to. Instead of accepting the performance, I opened the machine up, repasted the CPU and started figuring out what made computers tick. By Grade 10, I was upgrading RAM, installing graphics cards and learning that most problems have a solution if you are willing to investigate.'
  },
  {
    when: 'High school',
    tag: 'hardware',
    q: 'From satellite dishes to microcontrollers.',
    a: 'Growing up between Tarkastad and Cradock, I found ways to turn curiosity into practical skills. I worked with DStv installations, experimented with ESP microcontrollers, programmed small projects and designed low-voltage circuits. Computer Applications Technology introduced me to web development and programming. I was interested in more than just using technology. I wanted to understand how it worked.'
  },
  {
    when: 'Mar 2023 – May 2024',
    tag: 'support',
    q: 'The family business became my first IT department.',
    a: 'I worked as an IT Support Assistant at a family general store. I maintained POS systems, troubleshot Windows and Mac computers, looked after wired and wireless connectivity and helped expand a 15-camera CCTV installation, combining analogue cameras with networked PoE equipment. It was my first real lesson in keeping technology running because people depend on it.'
  },
  {
    when: '2023 – 2025',
    tag: 'degree',
    q: 'Could I turn practical curiosity into a profession?',
    a: 'I pursued a Bachelor’s of IT in Business Systems at IIE Rosebank. I graduated with distinction, became the overall top student in the Faculty of IT at the NMB campus and was invited to join the Golden Key International Honour Society. My academic highlights included 98% in Programming and 91% and 97% in Business Analysis modules. I discovered that I enjoyed the intersection between technology, business processes and people.'
  },
  {
    when: 'Jun 2024 – Jan 2025',
    tag: 'fieldwork',
    q: 'Not every IT problem happens behind a desk.',
    a: 'During my time at Ryan’s, I gained practical field experience with DStv installations and wireless internet service provider equipment. I worked with customer premises equipment, cabling, power connections and antenna alignment. It taught me to troubleshoot in the real world, where the environment does not always cooperate with the textbook.'
  },
  {
    when: 'Jun – Nov 2025',
    tag: 'business-analysis',
    q: 'What if a laundromat could stop relying on paper?',
    a: 'For my Work Integrated Learning project, I worked with a real laundromat in Port Elizabeth. I investigated its operations, identified process problems and helped design a digital solution involving basket and tag tracking, automated pricing, online bookings and standard operating procedures. I took on the Business Analyst and development responsibilities. The project earned 100%. It showed me how good technology starts with understanding the problem, not writing code.'
  },
  {
    when: 'Jan – Mar 2026',
    tag: 'people',
    q: 'Technology is about people, after all.',
    a: 'As a Campus Ambassador for Rosebank, I represented the institution during open days, orientation and registration. I helped prospective and returning students navigate the campus experience in English, isiXhosa and isiZulu. It strengthened something I value in IT: being approachable, communicating clearly and making complicated things easier for people.'
  },
  {
    when: 'Apr – Sep 2026',
    tag: 'artificial-intelligence',
    q: 'Could AI make the support process smarter?',
    a: 'Through the CAPACITI YES Programme, I worked with a team on OpsAssist, an AI-assisted ticket classification and routing platform. We worked with React, TypeScript and Supabase to build a system that could categorise incoming requests into HR, IT, Finance and Operations, while assigning priorities. It gave me practical exposure to collaborative software development and showed me how AI can solve everyday operational problems.'
  },
  {
    when: 'Sep 2026 – Present',
    tag: 'current',
    q: 'Now I help keep other people connected.',
    a: 'I joined Axxess as a Technical Support Agent. My day-to-day work involves helping customers troubleshoot fibre connectivity, routers, network configurations, VoIP and email problems over phone and email. Every ticket is a little investigation: understand the symptoms, isolate the cause, test a solution and communicate the outcome. It brings together the hardware, networking and problem-solving interests that started this journey.'
  },
]

export default function Journey({ onNavigate }) {
  const [open, setOpen] = useState(entries.length - 1)

  return (
    <section
      id="journey"
      className="relative min-h-full py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto">

        <p className="font-mono text-xs text-copper mb-2">
          /var/log/curiosity
        </p>

        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-paper">
          I was always going to end up here.
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed max-w-xl">
          Before the qualifications, job titles and projects, there was
          a kid taking apart a computer to make a game run better.
          This is how that curiosity turned into a career.
        </p>

        <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-slate">
          <span className="text-amber">09 entries</span>
          <span className="text-slate-dim">/</span>
          <span>2017 — Present</span>
          <span className="text-slate-dim">/</span>
          <span>Read oldest first</span>
        </div>

        <ol className="mt-10 border-l border-slate-dim">
          {entries.map((e, i) => {
            const isOpen = open === i
            const isNow = e.tag === 'current'

            return (
              <li
                key={e.when}
                className="relative pl-6 sm:pl-8 pb-2"
              >
                <span
                  className={`absolute -left-[5px] top-4 w-[9px] h-[9px] rounded-full ${
                    isNow
                      ? 'bg-amber shadow-[0_0_8px_2px_rgba(232,163,61,0.6)]'
                      : isOpen
                        ? 'bg-copper'
                        : 'bg-slate-dim'
                  }`}
                  aria-hidden="true"
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left py-3 group"
                >
                  <span className="flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-slate">
                    <span>[{e.when}]</span>
                    <span className="text-copper">{e.tag}</span>
                    {isNow && (
                      <span className="text-amber animate-pulse">
                        ● LIVE
                      </span>
                    )}
                  </span>

                  <span
                    className={`block mt-1 font-[var(--font-display)] text-lg sm:text-xl transition-colors ${
                      isOpen
                        ? 'text-amber'
                        : 'text-paper group-hover:text-amber'
                    }`}
                  >
                    {e.q}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pr-2">
                    <p className="text-sm sm:text-base text-paper/80 leading-relaxed max-w-xl">
                      {e.a}
                    </p>
                  </div>
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="font-mono text-sm text-amber">
            &gt; end_of_log: not_yet
            <span className="inline-block w-2 h-4 bg-amber align-middle ml-1 animate-pulse" />
          </span>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-mono text-xs uppercase tracking-wider border border-copper text-copper px-4 py-2 hover:bg-copper hover:text-ink transition-colors"
          >
            Start a conversation
          </button>
        </div>

      </div>
    </section>
  )
}
