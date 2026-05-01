import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Revenue' }

export default function RevenuePage() {
  return (
    <div className="px-8 py-10">
      <div className="mb-8">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
          <span className="text-ember">◆</span> Studio · Revenue
        </div>
        <h1 className="font-display text-4xl font-normal tracking-tight text-paper">
          Earnings &amp; <span className="italic">payouts.</span>
        </h1>
      </div>

      {/* Balance cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Available balance', value: '$1,284.50', sub: 'Ready to withdraw', action: 'Withdraw' },
          { label: 'Pending', value: '$342.00', sub: 'Processing (7 days)', action: null },
          { label: 'Total earned', value: '$9,812.40', sub: 'Since joining Orion+', action: null },
        ].map(({ label, value, sub, action }) => (
          <div key={label} className="bg-ink-3 border border-ink-4 p-6">
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">{label}</div>
            <div className="font-display text-4xl font-normal text-paper mb-1">{value}</div>
            <div className="text-xs text-paper-3 mb-4">{sub}</div>
            {action && (
              <button className="bg-ember text-ink text-sm font-medium px-4 py-2 hover:bg-ember/90 transition-colors">
                {action}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Revenue breakdown */}
      <div className="border border-ink-4 mb-8">
        <div className="px-5 py-3 border-b border-ink-4 flex items-center justify-between">
          <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4">Revenue breakdown · last 30 days</div>
        </div>
        {[
          { source: 'Subscription streams', amount: '$1,142.00', share: '70%', films: 8 },
          { source: 'Pay-per-view rentals', amount: '$480.00', share: '100% − fees', films: 3 },
          { source: 'Ad-supported views', amount: '$220.40', share: '60%', films: 2 },
        ].map((row, i) => (
          <div key={i} className={`grid grid-cols-[2fr_1fr_1fr_1fr] px-5 py-4 ${i < 2 ? 'border-b border-ink-4' : ''}`}>
            <div className="text-sm text-paper">{row.source}</div>
            <div className="text-sm text-paper-2">{row.amount}</div>
            <div className="text-sm text-paper-3 font-mono text-xs">{row.share}</div>
            <div className="text-sm text-paper-3">{row.films} films</div>
          </div>
        ))}
      </div>

      {/* Payout history */}
      <div>
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">Payout history</div>
        <div className="border border-ink-4">
          {[
            { date: 'Mar 1, 2026', amount: '$842.00', status: 'Paid', method: 'Bank transfer' },
            { date: 'Feb 1, 2026', amount: '$721.50', status: 'Paid', method: 'Bank transfer' },
            { date: 'Jan 1, 2026', amount: '$615.00', status: 'Paid', method: 'Bank transfer' },
          ].map((p, i) => (
            <div key={i} className={`grid grid-cols-[2fr_1fr_1fr_1fr] px-5 py-3.5 items-center ${i < 2 ? 'border-b border-ink-4' : ''}`}>
              <div className="text-sm text-paper">{p.date}</div>
              <div className="text-sm text-paper-2">{p.amount}</div>
              <div>
                <span className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 bg-emerald-900/40 text-emerald-400">
                  {p.status}
                </span>
              </div>
              <div className="text-sm text-paper-3">{p.method}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
