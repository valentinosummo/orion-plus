'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

export function UserMenu() {
  const [user, setUser]       = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    // Get current session on mount
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoading(false)
    })

    // Listen for login / logout events in real time
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_, session) => setUser(session?.user ?? null)
    )

    return () => subscription.unsubscribe()
  }, [])

  // Invisible placeholder while loading — prevents layout shift
  if (loading) return <div className="w-24 h-7" />

  if (user) {
    const displayName = user.user_metadata?.name ?? user.email?.split('@')[0]
    return (
      <div className="flex items-center gap-4">
        <span className="hidden md:block text-sm text-paper-3 truncate max-w-[140px]">
          {displayName}
        </span>
        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="text-sm text-paper-3 hover:text-paper transition-colors"
          >
            Sign out
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="hidden md:flex items-center gap-3">
      <Link
        href="/login"
        className="text-sm text-paper-3 hover:text-paper transition-colors"
      >
        Sign in
      </Link>
      <Link
        href="/pricing"
        className="text-sm bg-paper text-ink px-4 py-1.5 hover:bg-paper/90 transition-colors font-medium"
      >
        Subscribe
      </Link>
    </div>
  )
}
