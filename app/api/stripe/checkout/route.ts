import { NextResponse } from 'next/server'
import { createClient as createSupabase } from '@/lib/supabase/server'
import { stripe, PLANS } from '@/lib/stripe/client'

export async function POST(request: Request) {
  const supabase = createSupabase()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { plan, filmId } = body as { plan?: 'monthly' | 'annual'; filmId?: string }
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

  if (filmId) {
    // Pay-per-view checkout
    const { data: film } = await supabase
      .from('films')
      .select('title, price_cents, stripe_price_id')
      .eq('id', filmId)
      .single()

    if (!film) {
      return NextResponse.json({ error: 'Film not found' }, { status: 404 })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: user.email,
      line_items: [{ price: film.stripe_price_id, quantity: 1 }],
      success_url: `${appUrl}/watch/${filmId}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/film/${filmId}`,
      metadata: { userId: user.id, filmId },
    })

    return NextResponse.json({ url: session.url })
  }

  if (!plan || !PLANS[plan]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer_email: user.email,
    line_items: [{ price: PLANS[plan].priceId, quantity: 1 }],
    subscription_data: { trial_period_days: 14 },
    success_url: `${appUrl}/?subscribed=1`,
    cancel_url: `${appUrl}/pricing`,
    metadata: { userId: user.id, plan },
  })

  return NextResponse.json({ url: session.url })
}
