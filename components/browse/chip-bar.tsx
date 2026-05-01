'use client'

import { cn } from '@/lib/utils'
import type { FilterState, SortOption } from '@/types'

const SORT_OPTIONS: SortOption[] = [
  'Relevance', 'Recently added', 'Most watched', 'Highest rated', 'Shortest first', 'Longest first',
]

interface ChipBarProps {
  state: FilterState
  remove: (cat: keyof FilterState, val: string) => void
  clearAll: () => void
  sort: SortOption
  setSort: (s: SortOption) => void
  resultCount: number
}

export function ChipBar({ state, remove, clearAll, sort, setSort, resultCount }: ChipBarProps) {
  const activeFilters = Object.entries(state).flatMap(([cat, vals]) =>
    (vals as string[]).map((val: string) => ({ cat: cat as keyof FilterState, val }))
  )

  return (
    <div className="px-6 py-4 border-b border-ink-4 flex flex-wrap items-center gap-2">
      {/* Result count */}
      <span className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mr-2">
        {resultCount.toLocaleString()} films
      </span>

      {/* Active filter chips */}
      {activeFilters.map(({ cat, val }) => (
        <button
          key={`${cat}-${val}`}
          onClick={() => remove(cat, val)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ink-3 text-paper text-xs border border-ink-5 hover:border-ember transition-colors"
        >
          {val}
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 1l6 6M7 1L1 7" strokeLinecap="round" />
          </svg>
        </button>
      ))}

      {activeFilters.length > 0 && (
        <button
          onClick={clearAll}
          className="text-xs text-paper-3 hover:text-paper underline underline-offset-2 ml-1"
        >
          Clear all
        </button>
      )}

      <div className="flex-1" />

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="font-mono text-2xs tracking-metadata uppercase text-paper-4">Sort</span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className={cn(
            'bg-ink-3 text-paper text-sm px-3 py-1.5 border border-ink-4',
            'hover:border-ink-5 cursor-pointer appearance-none pr-8',
          )}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236B6558' strokeWidth='1.5' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 10px center',
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
