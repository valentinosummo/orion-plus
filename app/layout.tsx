import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s — Orion+',
    default: 'Orion+ · Cinema, Together.',
  },
  description:
    'A filmmaker-first streaming platform. Watch, support, and discover independent cinema.',
  openGraph: {
    siteName: 'Orion+',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
