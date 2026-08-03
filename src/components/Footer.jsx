export default function Footer() {
  return (
    <footer className="border-t border-slate-dim bg-ink-deep/40">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between gap-3 font-mono text-[10px] uppercase tracking-wider text-slate/70">

        <span>
          © {new Date().getFullYear()} Lukholo Mabuto
        </span>

        <span>
          Built with React &middot; Tailwind &middot; deployed on Cloudflare Pages
        </span>

      </div>

    </footer>
  )
}