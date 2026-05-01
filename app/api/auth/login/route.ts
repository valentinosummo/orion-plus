import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const formData = await request.formData()
  const email    = formData.get('email')    as string
  const password = formData.get('password') as string
  const redirect = formData.get('redirect') as string || '/'

  const supabase = createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    const url = new URL('/login', request.url)
    url.searchParams.set('error', 'invalid')
    url.searchParams.set('redirect', redirect)
    return NextResponse.redirect(url)
  }

  return NextResponse.redirect(new URL(redirect, request.url))
}
