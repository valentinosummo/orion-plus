import type { Metadata } from 'next'
import Link from 'next/link'
import { PasswordInput } from '@/components/ui/password-input'

export const metadata: Metadata = { title: 'Create account' }

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M15.68 8.18c0-.57-.05-1.12-.14-1.64H8v3.1h4.3a3.68 3.68 0 01-1.6 2.42v2h2.58c1.51-1.39 2.4-3.44 2.4-5.88z" fill="#4285F4"/>
    <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.59-2a4.77 4.77 0 01-7.11-2.5H1.06v2.07A8 8 0 008 16z" fill="#34A853"/>
    <path d="M3.6 9.56A4.8 4.8 0 013.35 8c0-.54.1-1.06.25-1.56V4.37H1.06A8 8 0 000 8c0 1.29.31 2.51.86 3.59l2.74-2.03z" fill="#FBBC05"/>
    <path d="M8 3.18c1.22 0 2.3.42 3.16 1.24l2.37-2.37A8 8 0 001.06 4.37L3.8 6.44A4.77 4.77 0 018 3.18z" fill="#EA4335"/>
  </svg>
)

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; error?: string }>
}) {
  const { plan, error } = await searchParams

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-display italic text-3xl font-medium text-paper">
            Orion<span className="text-ember">+</span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-ink-2 border border-ink-4 p-8">
          <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">
            {plan === 'filmmaker' ? 'Filmmaker account' : 'Create account'}
          </div>
          <h1 className="font-display text-2xl font-normal text-paper mb-2">
            Join the <span className="italic">cinema.</span>
          </h1>
          {plan && (
            <p className="text-sm text-paper-3 mb-6">
              {plan === 'monthly'    && '14-day free trial · $9.99/mo after'}
              {plan === 'annual'     && '14-day free trial · $79/yr after'}
              {plan === 'filmmaker'  && 'Upload your films and start earning.'}
            </p>
          )}
          {!plan && <div className="mb-6" />}

          {error && (
            <div className="bg-red-900/30 border border-red-800/50 text-red-400 text-sm px-4 py-3 mb-5">
              {error}
            </div>
          )}

          {/* Google */}
          <form action="/api/auth/oauth/google" method="POST" className="mb-4">
            <button
              type="submit"
              className="w-full bg-ink-3 border border-ink-4 text-paper text-sm py-3 hover:bg-ink-4 transition-colors flex items-center justify-center gap-3"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </form>

          <div className="relative flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-ink-4" />
            <span className="font-mono text-2xs tracking-metadata uppercase text-paper-4">or</span>
            <div className="flex-1 h-px bg-ink-4" />
          </div>

          {/* Email form */}
          <form action="/api/auth/signup" method="POST" className="space-y-4">
            <input type="hidden" name="plan" value={plan ?? ''} />

            <div>
              <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full bg-ink-3 border border-ink-4 text-paper text-sm px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@studio.com"
                className="w-full bg-ink-3 border border-ink-4 text-paper text-sm px-4 py-3"
              />
            </div>

            <div>
              <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-2">
                Password
              </label>
              <PasswordInput name="password" required minLength={8} placeholder="Min. 8 characters" />
            </div>

            <div>
              <label className="block font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'viewer',     label: 'Film viewer' },
                  { value: 'filmmaker',  label: 'Filmmaker'   },
                ].map(({ value, label }) => (
                  <label key={value} className="flex items-center gap-2.5 p-3 border border-ink-4 cursor-pointer hover:border-ink-5 transition-colors">
                    <input
                      type="radio"
                      name="role"
                      value={value}
                      defaultChecked={
                        (plan === 'filmmaker' && value === 'filmmaker') ||
                        (!plan && value === 'viewer')
                      }
                      className="accent-ember"
                    />
                    <span className="text-sm text-paper">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-paper text-ink text-sm font-medium py-3 hover:bg-paper/90 transition-colors mt-2"
            >
              {plan ? 'Start free trial' : 'Create account'}
            </button>

            <p className="text-xs text-paper-4 text-center leading-relaxed">
              By continuing you agree to our{' '}
              <Link href="/terms" className="underline underline-offset-1">Terms</Link> and{' '}
              <Link href="/privacy" className="underline underline-offset-1">Privacy Policy</Link>.
            </p>
          </form>
        </div>

        <p className="text-center text-sm text-paper-4 mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-paper-2 hover:text-paper underline underline-offset-2">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  )
}
