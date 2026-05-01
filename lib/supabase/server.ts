import { createServerClient, type CookieMethodsServer } from '@supabase/ssr'
import { cookies } from 'next/headers'

function cookieMethods(): CookieMethodsServer {
  const cookieStore = cookies()
  return {
    async getAll() {
      return (await cookieStore).getAll()
    },
    async setAll(cookiesToSet) {
      try {
        const store = await cookieStore
        cookiesToSet.forEach(({ name, value, options }) =>
          store.set(name, value, options)
        )
      } catch {}
    },
  }
}

export function createClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: cookieMethods() },
  )
}

export function createServiceClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: cookieMethods() },
  )
}
