import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Welcome, Filmmaker' }

const STEPS = [
  { n: '01', label: 'Create your studio', desc: 'Give your channel a name and bio.', href: '/studio' },
  { n: '02', label: 'Upload your first film', desc: 'MP4, MOV, or MXF up to 50 GB.', href: '/studio/upload' },
  { n: '03', label: 'Set your pricing', desc: 'Subscription, pay-per-view, or free.', href: '/studio/upload' },
]

export default function OnboardFilmmakerPage() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="font-mono text-2xs tracking-metadata uppercase text-ember mb-4">
            ◆ Filmmaker account
          </div>
          <div className="font-display italic text-4xl text-paper mb-3">
            Welcome to Orion<span className="text-ember">+</span>
          </div>
          <p className="text-paper-3">
            Three steps to get your first film live.
          </p>
        </div>

        <div className="space-y-3 mb-10">
          {STEPS.map(({ n, label, desc, href }) => (
            <Link key={n} href={href}
              className="flex items-start gap-5 p-5 border border-ink-4 hover:border-ink-5 hover:bg-ink-3 transition-all group">
              <div className="font-mono text-2xs tracking-metadata text-ember mt-0.5">{n}</div>
              <div>
                <div className="font-display italic text-paper mb-1 group-hover:text-paper">{label}</div>
                <div className="text-sm text-paper-4">{desc}</div>
              </div>
              <div className="ml-auto text-paper-4 group-hover:text-paper transition-colors">→</div>
            </Link>
          ))}
        </div>

        <div className="text-center font-mono text-2xs tracking-metadata uppercase text-paper-4">
          Check your email to confirm your account
        </div>
      </div>
    </div>
  )
}
