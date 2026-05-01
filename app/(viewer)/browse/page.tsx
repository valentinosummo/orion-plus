'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { FilterSidebar } from '@/components/browse/filter-sidebar'
import { ChipBar } from '@/components/browse/chip-bar'
import { FilmCard } from '@/components/film/film-card'
import { MOCK_BROWSE_FILMS } from '@/lib/mock-data'
import type { FilterState, SortOption } from '@/types'

const QUICK_PRESETS: { label: string; filters: Partial<FilterState> }[] = [
  { label: 'First features', filters: { format: ['Feature'], year: ['2024–now'] } },
  { label: 'Short films', filters: { format: ['Short'] } },
  { label: 'Documentaries', filters: { genre: ['Documentary'] } },
  { label: 'Free to watch', filters: { access: ['Free'] } },
  { label: 'Festival winners', filters: {} },
]

const EMPTY: FilterState = {
  genre: [], format: [], access: [], lang: [], year: [], runtime: [],
}

export default function BrowsePage() {
  const [filters, setFilters] = useState<FilterState>({
    genre: ['Drama', 'Documentary'],
    format: ['Feature'],
    access: ['Subscription', 'Free'],
    lang: [],
    year: ['2020–2023', '2024–now'],
    runtime: [],
  })
  const [sort, setSort] = useState<SortOption>('Relevance')

  const toggle = (cat: keyof FilterState, val: string) => {
    setFilters((f) => {
      const cur = f[cat]
      return {
        ...f,
        [cat]: cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val],
      }
    })
  }

  const remove = toggle
  const clearAll = () => setFilters(EMPTY)

  const totalActive = Object.values(filters).reduce((a, b) => a + b.length, 0)
  const resultCount = Math.max(38, 2453 - totalActive * 182)

  return (
    <>
      {/* Browse header */}
      <div className="px-8 pt-10 pb-6 border-b border-ink-4">
        <div className="font-mono text-2xs tracking-metadata uppercase text-paper-4 mb-3">
          <span className="text-ember">◆</span> Library
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-paper leading-none mb-4">
          Browse<span className="italic"> all films.</span>
        </h1>
        <p className="text-paper-3 text-sm max-w-xl">
          {(2453).toLocaleString()} films from independent studios worldwide.
          Use the filters to find your next watch.
        </p>
      </div>

      {/* Quick presets */}
      <div className="px-8 py-4 border-b border-ink-4 flex flex-wrap gap-2">
        {QUICK_PRESETS.map(({ label }) => (
          <button
            key={label}
            className="font-mono text-2xs tracking-metadata uppercase px-3 py-1.5 border border-ink-4 text-paper-3 hover:text-paper hover:border-ink-5 transition-colors"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-start">
        <FilterSidebar state={filters} toggle={toggle} clearAll={clearAll} />

        <main className="flex-1 min-w-0">
          <ChipBar
            state={filters}
            remove={remove}
            clearAll={clearAll}
            sort={sort}
            setSort={setSort}
            resultCount={resultCount}
          />

          {/* Film grid */}
          <div className="px-6 py-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {MOCK_BROWSE_FILMS.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </main>
      </div>
    </>
  )
}
