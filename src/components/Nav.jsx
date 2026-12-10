import { useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'journey', label: 'Journey' },
  { id: 'business', label: 'Business' },
  { id: 'application', label: 'Application' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'stack', label: 'Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav({ current, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (target) => {
    setMenuOpen(false)
    onNavigate(target)
  }

  return (
    <header className="min-h-20 shrink-0 border-b border-slate-dim bg-ink-deep/60 backdrop-blur-md relative z-30">
      <nav className="min-h-20 max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          className="font-mono text-sm tracking-widest text-paper/90 hover:text-amber transition-colors shrink-0"
        >
          LM<span className="text-copper">/</span>SYS
        </button>

        {/* Desktop navigation */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-8 font-mono text-xs tracking-wider">
          {links.slice(1).map((link) => (
            <li key={link.id}>
              <button
                onClick={() => navigate(link.id)}
                className={`uppercase transition-colors ${
                  current === link.id
                    ? 'text-amber'
                    : 'text-slate hover:text-amber'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop contact button */}
        <button
          onClick={() => navigate('contact')}
          className="hidden lg:block font-mono text-xs uppercase tracking-wider border border-copper text-copper px-4 py-2 hover:bg-copper hover:text-ink transition-colors shrink-0"
        >
          Contact
        </button>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="lg:hidden font-mono text-xs uppercase tracking-wider border border-slate-dim text-paper px-3 py-2 hover:border-amber hover:text-amber transition-colors"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-dim bg-ink-deep/95 backdrop-blur-md">
          <ul className="max-w-6xl mx-auto px-4 py-3">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => navigate(link.id)}
                  className={`w-full text-left font-mono text-xs uppercase tracking-wider py-3 border-b border-slate-dim/50 transition-colors ${
                    current === link.id
                      ? 'text-amber'
                      : 'text-slate hover:text-amber'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
