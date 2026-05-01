import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Analytics' }

const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
const VIEWS = [820, 1240, 980, 1680, 1420, 1841]
const MAX = Math.max(...VIEWS)

export default function AnalyticsPage() {
  return (
    <div className="px-8 py-10">
      <div className="mb-8">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
          <span className="text-ember">◆</span> Studio · Analytics
        </div>
        <h1 className="font-display text-4xl font-normal tracking-tight text-paper">
          Performance <span className="italic">overview.</span>
        </h1>
      </div>

      {/* Period selector */}
      <div className="flex gap-2 mb-8">
        {['7 days', '30 days', '90 days', '12 months', 'All time'].map((p, i) => (
          <button
            key={p}
            className={`font-mono text-2xs tracking-metadata uppercase px-3 py-1.5 border transition-colors ${
              i === 1
                ? 'bg-paper text-ink border-paper'
                : 'border-ink-4 text-paper-3 hover:border-ink-5 hover:text-paper'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="border border-ink-4 bg-ink-3 p-6 mb-6">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-5">Views · last 6 months</div>
        <div className="flex items-end gap-3 h-40">
          {MONTHS.map((m, i) => (
            <div key={m} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-ember/20 hover:bg-ember/40 transition-colors cursor-default"
                style={{ height: `${(VIEWS[i] / MAX) * 100}%` }}
              />
              <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4">{m}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total views', value: '12,481' },
          { label: 'Avg. completion', value: '72%' },
          { label: 'Watch time', value: '2,304h' },
          { label: 'New followers', value: '+184' },
        ].map(({ label, value }) => (
          <div key={label} className="border border-ink-4 bg-ink-3 p-5">
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">{label}</div>
            <div className="font-display text-3xl font-normal text-paper">{value}</div>
          </div>
        ))}
      </div>

      {/* Top films */}
      <div className="border border-ink-4">
        <div className="px-5 py-3 border-b border-ink-4">
          <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4">Top performing films</div>
        </div>
        {[
          { title: 'The Afternoons of Lisbon', views: 4821, completion: '78%', revenue: '$742' },
          { title: 'Salt and Silence', views: 3102, completion: '71%', revenue: '$490' },
          { title: 'Every River Finds the Sea', views: 1204, completion: '65%', revenue: '$180' },
        ].map((film, i) => (
          <div key={i} className={`grid grid-cols-[2fr_1fr_1fr_1fr] px-5 py-4 items-center ${i < 2 ? 'border-b border-ink-4' : ''}`}>
            <div className="font-display italic text-paper text-sm">{film.title}</div>
            <div className="text-sm text-paper-2">{film.views.toLocaleString()}</div>
            <div className="text-sm text-paper-2">{film.completion}</div>
            <div className="text-sm text-paper-2">{film.revenue}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
