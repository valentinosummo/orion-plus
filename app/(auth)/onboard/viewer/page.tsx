import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Welcome to Orion+' }

export default function OnboardViewerPage() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="font-display italic text-4xl text-paper mb-3">
          Welcome to Orion<span className="text-ember">+</span>
        </div>
        <p className="text-paper-3 text-lg mb-10">
          Your account is ready. Start exploring independent cinema.
        </p>

        <div className="grid grid-cols-1 gap-3 mb-8">
          <Link href="/browse"
            className="bg-paper text-ink text-sm font-medium px-6 py-3 hover:bg-paper/90 transition-colors">
            Browse the library →
          </Link>
          <Link href="/pricing"
            className="bg-ink-3 border border-ink-4 text-paper text-sm px-6 py-3 hover:bg-ink-4 transition-colors">
            Upgrade to full access
          </Link>
        </div>

        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4">
          Check your email to confirm your account
        </div>
      </div>
    </div>
  )
}
