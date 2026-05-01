import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const formData = await request.formData()
  const name     = formData.get('name')     as string
  const email    = formData.get('email')    as string
  const password = formData.get('password') as string
  const role     = formData.get('role')     as string || 'viewer'
  const plan     = formData.get('plan')     as string

  const supabase = createClient()

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // These values get stored in the profile trigger we set up in Supabase
      data: { name, role },
    },
  })

  if (error) {
    const url = new URL('/signup', request.url)
    url.searchParams.set('error', error.message)
    if (plan) url.searchParams.set('plan', plan)
    return NextResponse.redirect(url)
  }

  // Filmmaker → onboarding wizard
  if (role === 'filmmaker') {
    return NextResponse.redirect(new URL('/onboard/filmmaker', request.url))
  }

  // Paid plan → Stripe checkout
  if (plan === 'monthly' || plan === 'annual') {
    return NextResponse.redirect(
      new URL(`/api/stripe/checkout?plan=${plan}`, request.url)
    )
  }

  // Default → viewer onboarding
  return NextResponse.redirect(new URL('/onboard/viewer', request.url))
}
