import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Studio Dashboard' }

const STATS = [
  { label: 'Total views', value: '12,481', delta: '+18%', up: true },
  { label: 'Watch time', value: '2,304h', delta: '+11%', up: true },
  { label: 'Revenue', value: '$1,842', delta: '+24%', up: true },
  { label: 'Subscribers', value: '341', delta: '-3%', up: false },
]

const RECENT_FILMS = [
  { title: 'The Afternoons of Lisbon', views: 4821, revenue: '$742', status: 'Live' },
  { title: 'Salt and Silence', views: 3102, revenue: '$490', status: 'Live' },
  { title: 'Every River Finds the Sea', views: 1204, revenue: '$180', status: 'Processing' },
  { title: 'Untitled Documentary (Draft)', views: 0, revenue: '$0', status: 'Draft' },
]

export default function StudioDashboardPage() {
  return (
    <div className="px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
          <span className="text-ember">◆</span> Overview · Last 30 days
        </div>
        <h1 className="font-display text-4xl font-normal tracking-tight text-paper">
          Good morning, <span className="italic">Clara.</span>
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {STATS.map(({ label, value, delta, up }) => (
          <div key={label} className="bg-ink-3 border border-ink-4 p-5">
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
              {label}
            </div>
            <div className="font-display text-3xl font-normal text-paper mb-1">{value}</div>
            <div className={`font-mono text-2xs tracking-metadata ${up ? 'text-emerald-400' : 'text-red-400'}`}>
              {delta} vs prev period
            </div>
          </div>
        ))}
      </div>

      {/* Films table */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-normal text-paper">Your Films</h2>
          <Link href="/studio/upload">
            <button className="text-sm text-paper-3 hover:text-paper border border-ink-4 px-4 py-1.5 transition-colors">
              + Upload new
            </button>
          </Link>
        </div>

        <div className="border border-ink-4">
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-ink-4 px-5 py-3">
            {['Film', 'Views', 'Revenue', 'Status'].map((h) => (
              <div key={h} className="font-mono text-2xs tracking-metadata uppercase text-paper-4">{h}</div>
            ))}
          </div>
          {RECENT_FILMS.map((film, i) => (
            <div
              key={i}
              className={`grid grid-cols-[2fr_1fr_1fr_1fr] px-5 py-4 items-center ${
                i < RECENT_FILMS.length - 1 ? 'border-b border-ink-4' : ''
              } hover:bg-ink-3 transition-colors`}
            >
              <div className="font-display italic text-paper text-sm">{film.title}</div>
              <div className="text-sm text-paper-2">{film.views.toLocaleString()}</div>
              <div className="text-sm text-paper-2">{film.revenue}</div>
              <div>
                <span className={`font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 ${
                  film.status === 'Live' ? 'bg-emerald-900/40 text-emerald-400' :
                  film.status === 'Processing' ? 'bg-amber-900/40 text-amber-400' :
                  'bg-ink-4 text-paper-4'
                }`}>
                  {film.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Upload a new film', desc: 'Add to your catalogue', href: '/studio/upload', icon: '↑' },
          { label: 'View analytics', desc: 'Deep-dive into performance', href: '/studio/analytics', icon: '◎' },
          { label: 'Manage your store', desc: 'Merch and downloads', href: '/studio/store', icon: '◈' },
        ].map(({ label, desc, href, icon }) => (
          <Link key={href} href={href}>
            <div className="border border-ink-4 p-5 hover:border-ink-5 hover:bg-ink-3 transition-all group">
              <div className="text-ember text-xl mb-3 font-mono">{icon}</div>
              <div className="font-display italic text-paper mb-1">{label}</div>
              <div className="text-sm text-paper-4">{desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
