import Link from 'next/link'

const FOOTER_LINKS = {
  Watch: [
    { label: 'Showing Today', href: '/' },
    { label: 'Browse Library', href: '/browse' },
    { label: 'New Releases', href: '/browse?filter=new' },
    { label: 'Free with Ads', href: '/browse?access=free' },
  ],
  Filmmakers: [
    { label: 'Submit Your Film', href: '/studio' },
    { label: 'How It Works', href: '/filmmakers' },
    { label: 'Revenue Share', href: '/filmmakers#revenue' },
    { label: 'Studio Dashboard', href: '/studio/dashboard' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Journal', href: '/journal' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
  ],
  Legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-ink-4 mt-24">
      <div className="px-8 py-16 grid grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl">
        {Object.entries(FOOTER_LINKS).map(([section, links]) => (
          <div key={section}>
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-5">
              {section}
            </div>
            <ul className="space-y-3">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-paper-3 hover:text-paper transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ink-4 px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
        <div className="font-display italic text-lg font-medium text-paper">
          Orion<span className="text-ember">+</span>
        </div>
        <div className="font-mono text-2xs tracking-metadata text-paper-4 uppercase">
          © {new Date().getFullYear()} Orion+ · Cinema, Together.
        </div>
      </div>
    </footer>
  )
}
