const groups = [
  {
    label: 'Business & Analysis',
    items: [
      'Requirements Gathering',
      'Process Mapping',
      'Business Analysis',
      'IT Project Management',
      'ERP Systems',
      'UML & Flowcharting',
    ],
  },
  {
    label: 'Software & AI',
    items: [
      'React',
      'TypeScript',
      'TanStack Start',
      'Supabase / Postgres',
      'Cloudflare Workers',
      'Zod',
      'Python',
      'Prompt Engineering',
    ],
  },
  {
    label: 'Hardware & Embedded',
    items: [
      'ESP32 / Arduino',
      'Circuit Design',
      'Sensor Integration',
      'PC Building',
      'Low-Voltage Systems',
    ],
  },
  {
  label: 'Networking & Support',
  items: [
    'Router Configuration',
    'Network Troubleshooting',
    'VoIP Support',
    'Email Troubleshooting',
    'MikroTik RouterOS',
    'Ubiquiti',
    'Cambium',
    'TCP/IP, DNS, DHCP',
  ],
  },
  {
    label: 'Languages',
    items: [
      'isiXhosa — Native',
      'isiZulu — Advanced',
      'English — Professional',
    ],
  },
]

const certifications = [
  'CompTIA A+ / Network+ (in progress)',
  'Cisco IT Support',
  'Google AI Essentials',
  'Generative AI Prompt Engineering',
  'Python for Data Science',
  'IT Support Technician (Alison)',
  'AI Bootcamp (CAPACITI)',
]

export default function Stack() {
  return (
    <section
      id="stack"
      className="relative min-h-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-ink-deep/30"
    >
      <div className="max-w-6xl mx-auto">

        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber mb-2">
          The Stack
        </p>

        <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-paper mb-10 sm:mb-12">
          What runs under all three layers
        </h2>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10">

          {groups.map((group) => (
            <div key={group.label}>

              <h3 className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-copper mb-4">
                {group.label}
              </h3>

              <ul className="flex flex-wrap gap-2">

                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[10px] sm:text-xs text-paper/90 border border-slate-dim px-3 py-1.5 hover:border-amber hover:text-amber transition-colors"
                  >
                    {item}
                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>

        <div className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-slate-dim">

          <h3 className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-copper mb-4">
            Certifications
          </h3>

          <ul className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-2 text-sm text-slate">

            {certifications.map((certification) => (
              <li key={certification}>
                {certification}
              </li>
            ))}

          </ul>

        </div>
      </div>
    </section>
  )
}
