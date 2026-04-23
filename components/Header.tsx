import Link from 'next/link'

export default function Header() {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between"
      style={{ borderBottom: '1px solid rgba(57, 255, 20, 0.18)' }}
    >
      <Link
        href="/"
        className="font-mono font-bold text-white hover:text-neon-green transition-colors"
        aria-label="Michelle Hadfield — home"
      >
        michellehadfield<span className="text-neon-green text-glow-green">.DEV</span>
      </Link>

      {/* Desktop-only nav links */}
      <nav aria-label="Main navigation" className="hidden md:block">
        <ul className="flex items-center gap-6" role="list">
          {[
            { href: '/', label: 'Home' },
            { href: '/about', label: 'About Me' },
            { href: '/work-philosophy', label: 'Work Philosophy' },
            { href: '/blog', label: 'Blog' },
            { href: '/personal', label: 'Personal Life' },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="font-mono text-sm text-text-secondary hover:text-white transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
