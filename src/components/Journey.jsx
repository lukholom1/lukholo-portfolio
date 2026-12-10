import { useState } from 'react'

// Origin log: the career told as a boot log. Each line is a question; open it to read the answer.
const entries = [
  { when: 'Grade 8', tag: 'hardware', q: 'Why did a Grade 8 learner open up the family PC?', a: 'It began with GTA on the family computer. He wanted it to run better, so he repasted the CPU under the stock cooler. By Grade 10 he was adding RAM and a graphics card.' },
  { when: 'High school', tag: 'hardware', q: 'What do DStv dishes and ESP boards have in common?', a: 'Both were learning by doing. He installed DStv equipment, programmed ESP microcontrollers and designed low-voltage circuits, growing up in Tarkastad and finishing school in Cradock.' },
  { when: 'Mar 2023 – May 2024', tag: 'support', q: 'Who fixes the till when it breaks?', a: 'IT Support Assistant at a family general store: POS systems, network equipment and CCTV, all hands-on.' },
  { when: '2023 – 2025', tag: 'degree', q: 'What does a top achiever do with 360 credits?', a: 'BIT in Business Systems at IIE Rosebank, finished with distinction and as overall top achiever in third year. Programming 98%, Business Analysis 91% and 97%, Golden Key member.' },
  { when: '2024 – 2025', tag: 'teaching', q: 'What happens when the student teaches the class?', a: 'He tutored a web development class at Rosebank, helping students untangle code and concepts.' },
  { when: 'Jun – Nov 2025', tag: 'business', q: 'How do you stop a laundromat losing washing?', a: 'Six months with a real laundromat: a tag and basket tracking system, an online booking app, automated pricing and SOPs. It earned 100% for Work Integrated Learning.' },
  { when: 'Jan – Mar 2026', tag: 'people', q: 'Who is the first face of a campus?', a: 'Campus Ambassador at open days, orientation and registration, helping people in English, isiXhosa and isiZulu.' },
  { when: 'Mar – Sep 2026', tag: 'software', q: 'Can a support ticket route itself?', a: 'On the CAPACITI YES Programme he built OpsAssist with a team. AI sorts requests into HR, IT, Finance or Operations and sets the priority.' },
  { when: 'Sep 2026', tag: 'now', q: 'What happens when a router, VoIP line or inbox stops working?', a: 'Technical Support Agent at Axxess. He configures routers, troubleshoots networks and fixes VoIP and email problems for clients by phone and email.' },
]

export default function Journey({ onNavigate }) {
  const [open, setOpen] = useState(entries.length - 1)

  return (
    <section id="journey" className="relative min-h-full py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-xs text-copper mb-2">/var/log/curiosity</p>
        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-paper">
          Every job started as a question
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate leading-relaxed max-w-xl">
          Read it like a boot log, oldest line first. Open any line to see what he found out.
        </p>

        <ol className="mt-10 border-l border-slate-dim">
          {entries.map((e, i) => {
            const isOpen = open === i
            const isNow = e.tag === 'now'
            return (
              <li key={e.when} className="relative pl-6 sm:pl-8 pb-2">
                <span
                  className={`absolute -left-[5px] top-4 w-[9px] h-[9px] rounded-full ${isNow ? 'bg-amber shadow-[0_0_8px_2px_rgba(232,163,61,0.6)]' : isOpen ? 'bg-copper' : 'bg-slate-dim'}`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left py-3 group"
                >
                  <span className="block font-mono text-[11px] text-slate">
                    [{e.when}] {e.tag}
                  </span>
                  <span className={`block mt-1 font-[var(--font-display)] text-lg sm:text-xl transition-colors ${isOpen ? 'text-amber' : 'text-paper group-hover:text-amber'}`}>
                    {e.q}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm sm:text-base text-paper/80 leading-relaxed max-w-xl">
                    {e.a}
                  </p>
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="font-mono text-sm text-amber">
            &gt; next: your question<span className="inline-block w-2 h-4 bg-amber align-middle ml-1 animate-pulse" />
          </span>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-mono text-xs uppercase tracking-wider border border-copper text-copper px-4 py-2 hover:bg-copper hover:text-ink transition-colors"
          >
            Ask him
          </button>
        </div>
      </div>
    </section>
  )
}
