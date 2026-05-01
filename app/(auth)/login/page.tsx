import type { Metadata } from 'next'
import Link from 'next/link'
import { PasswordInput } from '@/components/ui/password-input'

export const metadata: Metadata = { title: 'Sign in' }

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M15.68 8.18c0-.57-.05-1.12-.14-1.64H8v3.1h4.3a3.68 3.68 0 01-1.6 2.42v2h2.58c1.51-1.39 2.4-3.44 2.4-5.88z" fill="#4285F4"/>
    <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.59-2a4.77 4.77 0 01-7.11-2.5H1.06v2.07A8 8 0 008 16z" fill="#34A853"/>
    <path d="M3.6 9.56A4.8 4.8 0 013.35 8c0-.54.1-1.06.25-1.56V4.37H1.06A8 8 0 000 8c0 1.29.31 2.51.86 3.59l2.74-2.03z" fill="#FBBC05"/>
    <path d="M8 3.18c1.22 0 2.3.42 3.16 1.24l2.37-2.37A8 8 0 001.06 4.37L3.8 6.44A4.77 4.77 0 018 3.18z" fill="#EA4335"/>
  </svg>
)

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string }>
}) {
  const { redirect, error } = await searchParams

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
            Sign in
          </div>
          <h1 className="font-display text-2xl font-normal text-paper mb-7">
            Welcome <span className="italic">back.</span>
          </h1>

          {error && (
            <div className="bg-red-900/30 border border-red-800/50 text-red-400 text-sm px-4 py-3 mb-5">
              {error === 'invalid' ? 'Invalid email or password.' : 'Something went wrong.'}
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
          <form action="/api/auth/login" method="POST" className="space-y-4">
            <input type="hidden" name="redirect" value={redirect ?? '/'} />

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
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-2xs tracking-metadata uppercase text-paper-4">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs text-paper-4 hover:text-paper-2 underline underline-offset-2">
                  Forgot password?
                </Link>
              </div>
              <PasswordInput name="password" required placeholder="••••••••" />
            </div>

            <button
              type="submit"
              className="w-full bg-paper text-ink text-sm font-medium py-3 hover:bg-paper/90 transition-colors"
            >
              Sign in
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-paper-4 mt-6">
          New to Orion+?{' '}
          <Link href="/signup" className="text-paper-2 hover:text-paper underline underline-offset-2">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  )
}
