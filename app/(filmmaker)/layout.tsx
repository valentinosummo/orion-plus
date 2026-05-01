import Link from 'next/link'

const STUDIO_NAV = [
  { label: 'Dashboard', href: '/studio' },
  { label: 'Upload', href: '/studio/upload' },
  { label: 'Analytics', href: '/studio/analytics' },
  { label: 'Revenue', href: '/studio/revenue' },
  { label: 'Store', href: '/studio/store' },
]

export default function FilmmakerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-2">
      {/* Studio top bar */}
      <header className="border-b border-ink-4 px-6 h-14 flex items-center gap-6"
        style={{ background: 'rgba(20,19,17,0.95)', backdropFilter: 'blur(12px)' }}
      >
        <Link href="/" className="font-display italic text-xl text-paper mr-2">
          Orion<span className="text-ember">+</span>
        </Link>
        <div className="w-px h-4 bg-ink-5" />
        <span className="font-mono text-2xs tracking-metadata uppercase text-paper-4">Studio</span>

        <nav className="hidden md:flex items-center gap-5 ml-2">
          {STUDIO_NAV.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-paper-3 hover:text-paper transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <Link href="/studio/upload">
          <button className="bg-ember text-ink text-sm font-medium px-4 py-1.5 hover:bg-ember/90 transition-colors">
            + Upload Film
          </button>
        </Link>
      </header>

      <main className="max-w-screen-xl mx-auto">{children}</main>
    </div>
  )
}
