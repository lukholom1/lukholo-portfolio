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
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-copper p-1 bg-ink-deep shadow-[0_0_20px_rgba(201,123,74,0.15)]">
            <img
              src="/profile.jpg"
              alt="Lukholo Mabuto"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-copper mb-5 sm:mb-6">
          Business Systems &middot; AI Development &middot; Embedded Hardware
        </p>

        <h1 className="font-[var(--font-display)] font-semibold text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-paper max-w-4xl">
          I take business problems all the way down to working systems.
        </h1>

        <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg text-slate leading-relaxed">
          Lukholo Mabuto — IT Digital Associate at CAPACITI, Nelson Mandela Bay, South Africa.
          I map the process, build the software, and when the problem needs it, I solder the
          board too. Three layers, one throughline: understand it, then make it work.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
          <button
            onClick={() => onNavigate('business')}
            className="font-mono text-xs sm:text-sm uppercase tracking-wider bg-copper text-ink px-5 sm:px-6 py-3 hover:bg-amber transition-colors"
          >
            See the stack →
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

          <span>Overall Top Achiever, IIE Rosebank</span>

          <span className="hidden sm:inline text-copper">
            ·
          </span>

          <span>Golden Key Honour Society</span>
        </div>
      </div>
    </section>
  )
}