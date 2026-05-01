import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
  typescript: true,
})

export const PLANS = {
  monthly: {
    name: 'Monthly',
    priceId: process.env.STRIPE_PRICE_MONTHLY!,
    amount: 999,
    interval: 'month' as const,
  },
  annual: {
    name: 'Annual',
    priceId: process.env.STRIPE_PRICE_ANNUAL!,
    amount: 7900,
    interval: 'year' as const,
  },
} as const

export function formatPrice(cents: number, currency = 'usd') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}
