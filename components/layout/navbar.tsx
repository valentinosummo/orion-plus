'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { UserMenu } from '@/components/layout/user-menu'

const NAV_LINKS = [
  { label: 'Showing', href: '/' },
  { label: 'Browse', href: '/browse' },
  { label: 'Filmmakers', href: '/filmmakers' },
  { label: 'Categories', href: '/categories' },
  { label: 'Journal', href: '/journal' },
]

export function Navbar() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <nav
      className="sticky top-0 z-50 flex items-center gap-8 px-8 h-14 border-b border-ink-4"
      style={{ background: 'rgba(10, 9, 8, 0.92)', backdropFilter: 'blur(12px)' }}
    >
      {/* Wordmark */}
      <Link
        href="/"
        className="flex-shrink-0 font-display italic text-xl font-medium text-paper tracking-tight"
      >
        Orion<span className="text-ember">+</span>
      </Link>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map(({ label, href }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'text-sm transition-colors duration-150',
                active ? 'text-paper font-medium' : 'text-paper-3 hover:text-paper',
              )}
            >
              {label}
            </Link>
          )
        })}
      </div>

      <div className="flex-1" />

      {/* Search */}
      <button
        onClick={() => setSearchOpen(!searchOpen)}
        className="text-paper-3 hover:text-paper transition-colors p-1.5"
        aria-label="Search"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l3 3" strokeLinecap="round" />
        </svg>
      </button>

      {/* Auth — shows Sign in/Subscribe or username/Sign out */}
      <UserMenu />

      {/* Mobile menu button */}
      <button className="md:hidden text-paper-3 hover:text-paper p-1.5" aria-label="Menu">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 4h14M2 9h14M2 14h14" strokeLinecap="round" />
        </svg>
      </button>
    </nav>
  )
}
