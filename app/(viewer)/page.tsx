'use client'

import { useState } from 'react'
import { Hero } from '@/components/film/hero'
import { FilmRow } from '@/components/film/film-row'
import { EditorialIntro } from '@/components/film/editorial-intro'
import { MOCK_FILMS } from '@/lib/mock-data'

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0)
  const heroFilms = MOCK_FILMS.hero
  const heroFilm = heroFilms[heroIndex]

  const nav = (dir: number) => {
    setHeroIndex((heroIndex + dir + heroFilms.length) % heroFilms.length)
  }

  return (
    <>
      <Hero
        film={heroFilm}
        index={heroIndex}
        total={heroFilms.length}
        onPrev={() => nav(-1)}
        onNext={() => nav(1)}
      />

      <EditorialIntro />

      <FilmRow
        subtitle="Most-watched this week"
        title="Trending Now"
        films={MOCK_FILMS.trending}
        accent
      />

      <FilmRow
        subtitle="Under 25 minutes"
        title="New Shorts"
        films={MOCK_FILMS.shorts}
      />

      <FilmRow
        subtitle="From our programmers"
        title="Staff Picks"
        films={MOCK_FILMS.staff}
        accent
      />

      <FilmRow
        subtitle="No membership required"
        title="Free with Ads"
        films={MOCK_FILMS.ads}
      />

      <FilmRow
        subtitle="From the festival circuit"
        title="Award Winners"
        films={MOCK_FILMS.awards}
        accent
      />
    </>
  )
}
