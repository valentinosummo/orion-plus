import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Plans & Pricing',
  description: 'Choose your Orion+ membership. Cancel any time.',
}

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    interval: 'forever',
    description: 'Watch ad-supported films from our free catalogue.',
    features: [
      'Access to 400+ free films',
      'Ad-supported viewing',
      'Browse the full catalogue',
    ],
    cta: 'Start watching',
    href: '/signup',
    highlight: false,
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$9.99',
    interval: '/ month',
    description: 'Full access to every film in the library.',
    features: [
      'Everything in Free',
      'Ad-free viewing',
      '2,400+ films',
      'New releases every week',
      'Filmmaker commentary tracks',
      'Download up to 5 films',
    ],
    cta: 'Start free trial',
    href: '/signup?plan=monthly',
    highlight: false,
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '$79',
    interval: '/ year',
    badge: 'Save 34%',
    description: 'Everything in Monthly, billed once a year.',
    features: [
      'Everything in Monthly',
      'Priority access to premieres',
      'Exclusive filmmaker Q&As',
      'Download unlimited films',
      'Early access to new features',
    ],
    cta: 'Start free trial',
    href: '/signup?plan=annual',
    highlight: true,
  },
]

const FAQS = [
  {
    q: 'Can I cancel any time?',
    a: 'Yes. Cancel from your account settings and you keep access until the end of your current period.',
  },
  {
    q: 'How does the free trial work?',
    a: 'Your first 14 days are free. No charge until the trial ends, and we send a reminder 3 days before.',
  },
  {
    q: 'How is revenue shared with filmmakers?',
    a: 'Filmmakers earn 70% of subscription revenue attributed to their films, plus 100% of pay-per-view minus payment processing.',
  },
  {
    q: 'What is pay-per-view?',
    a: 'Some films are available to rent individually, typically $2.99–$5.99. You get 48 hours of unlimited viewing after purchase.',
  },
]

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="font-mono text-2xs tracking-metadata uppercase text-ember mb-4">
          ◆ Membership
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-normal tracking-tight text-paper leading-none mb-5">
          Cinema, <span className="italic">valued fairly.</span>
        </h1>
        <p className="text-paper-3 text-lg max-w-xl mx-auto leading-relaxed">
          Every plan supports filmmakers directly. 70% of revenue goes back
          to the studios whose films you watch.
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`p-7 border flex flex-col ${
              plan.highlight
                ? 'border-ember bg-ember-dim'
                : 'border-ink-4 bg-ink-2'
            }`}
          >
            {plan.highlight && (
              <div className="font-mono text-2xs tracking-metadata uppercase text-ember mb-4">
                ◆ Most popular
              </div>
            )}
            {'badge' in plan && plan.badge && !plan.highlight && (
              <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-4">
                {plan.badge}
              </div>
            )}

            <div className="mb-1 font-mono text-2xs tracking-metadata uppercase text-paper-4">
              {plan.name}
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="font-display text-4xl font-normal text-paper">{plan.price}</span>
              <span className="text-paper-3 text-sm">{plan.interval}</span>
            </div>
            {'badge' in plan && plan.badge && (
              <div className="font-mono text-2xs tracking-metadata uppercase text-ember mb-3">
                {plan.badge}
              </div>
            )}
            <p className="text-paper-3 text-sm mb-6">{plan.description}</p>

            <ul className="space-y-2.5 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-paper-2">
                  <span className="text-ember mt-0.5 flex-shrink-0">◆</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link href={plan.href}>
              <Button
                variant={plan.highlight ? 'ember' : 'secondary'}
                size="lg"
                className="w-full justify-center"
              >
                {plan.cta}
              </Button>
            </Link>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div className="border-t border-ink-4 pt-12">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-8">
          Frequently asked questions
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FAQS.map(({ q, a }) => (
            <div key={q}>
              <div className="font-display italic text-paper mb-2">{q}</div>
              <p className="text-sm text-paper-3 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
