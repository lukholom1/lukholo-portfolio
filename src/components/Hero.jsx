export default function Hero({ onNavigate }) {
  return (
    <section
      id="top"
      className="relative min-h-full flex flex-col justify-center py-16 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* schematic backdrop */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 800 500"
        aria-hidden="true"
      >
        <path
          d="M0 400 H200 V300 H400 V450 H800"
          stroke="#c97b4a"
          strokeWidth="1.5"
          fill="none"
        />

        <path
          d="M0 120 H150 V60 H500 V180 H800"
          stroke="#47607a"
          strokeWidth="1.5"
          fill="none"
        />

        <circle cx="200" cy="400" r="4" fill="#e8a33d" />
        <circle cx="400" cy="300" r="4" fill="#e8a33d" />
        <circle cx="150" cy="60" r="4" fill="#e8a33d" />
        <circle cx="500" cy="180" r="4" fill="#e8a33d" />
      </svg>

      <div className="relative max-w-6xl mx-auto w-full">

        {/* Profile photo */}
        <div className="mb-7">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border border-copper">
            <img
              src="avatar.jpg"
              alt="avatar.jpg"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-copper mb-5 sm:mb-6">
          Business Systems &middot; AI Development &middot; Embedded Hardware
        </p>

        <h1 className="font-[var(--font-display)] font-semibold text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-paper max-w-4xl">
          TURNING PROBLEMS INTO SYSTEMS THAT WORK
        </h1>
        <p className="mt-5 font-mono text-xs sm:text-sm text-amber">
            Now: Technical Support Agent at Axxess
        </p>

        <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg text-slate leading-relaxed">
          I'm Lukholo Mabuto, a Business Systems IT graduate who enjoys figuring out how things work — then finding better ways to make them work. From business process analysis and IT support to software, AI, and hardware projects, I like working where business needs meet technology.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
          <button
            onClick={() => onNavigate('journey')}
            className="font-mono text-xs sm:text-sm uppercase tracking-wider bg-copper text-ink px-5 sm:px-6 py-3 hover:bg-amber transition-colors"
          >
            Open the origin log →
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="font-mono text-xs sm:text-sm uppercase tracking-wider border border-slate text-paper px-5 sm:px-6 py-3 hover:border-amber hover:text-amber transition-colors"
          >
            Get in touch
          </button>
        </div>

        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-x-10 sm:gap-y-3 font-mono text-[10px] sm:text-xs text-slate uppercase tracking-wider">
          <span>BIT Business Systems — Distinction</span>

          <span className="hidden sm:inline text-copper">
            ·
          </span>

          <span>Overall Top Achiever, IIE Rosebank Nelson Mandela Bay 2025, Faculty of ICT</span>

          <span className="hidden sm:inline text-copper">
            ·
          </span>

          <span>Golden Key Honour Society</span>
        </div>
      </div>
    </section>
  )
}
