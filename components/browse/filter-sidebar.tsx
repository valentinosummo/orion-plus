'use client'

import { cn } from '@/lib/utils'
import type { FilterState } from '@/types'

interface FilterSidebarProps {
  state: FilterState
  toggle: (cat: keyof FilterState, val: string) => void
  clearAll: () => void
}

const FILTERS: { key: keyof FilterState; label: string; options: string[] }[] = [
  {
    key: 'genre',
    label: 'Genre',
    options: ['Drama', 'Documentary', 'Comedy', 'Thriller', 'Horror', 'Animation', 'Experimental'],
  },
  {
    key: 'format',
    label: 'Format',
    options: ['Feature', 'Short', 'Series', 'Documentary'],
  },
  {
    key: 'access',
    label: 'Access',
    options: ['Subscription', 'Pay-per-view', 'Free'],
  },
  {
    key: 'lang',
    label: 'Language',
    options: ['English', 'French', 'Portuguese', 'Korean', 'Japanese', 'Spanish', 'German'],
  },
  {
    key: 'year',
    label: 'Year',
    options: ['Before 2010', '2010–2019', '2020–2023', '2024–now'],
  },
  {
    key: 'runtime',
    label: 'Runtime',
    options: ['Under 20 min', '20–59 min', '60–90 min', 'Over 90 min'],
  },
]

export function FilterSidebar({ state, toggle }: FilterSidebarProps) {
  return (
    <aside className="hidden md:block w-52 flex-shrink-0 px-8 pt-6 pb-16 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto">
      <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-6">
        Filter
      </div>

      <div className="space-y-7">
        {FILTERS.map(({ key, label, options }) => (
          <div key={key}>
            <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
              {label}
            </div>
            <div className="space-y-1.5">
              {options.map((opt) => {
                const active = state[key].some(
                  (v) => v.toLowerCase() === opt.toLowerCase(),
                )
                return (
                  <button
                    key={opt}
                    onClick={() => toggle(key, opt)}
                    className={cn(
                      'block w-full text-left text-sm px-2.5 py-1.5 transition-colors',
                      active
                        ? 'bg-ink-3 text-paper border-l-2 border-ember'
                        : 'text-paper-3 hover:text-paper hover:bg-ink-3',
                    )}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
