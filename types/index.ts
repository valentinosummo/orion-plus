export type AccessType = 'subscription' | 'pay_per_view' | 'free' | 'ad_supported'
export type FilmFormat = 'feature' | 'short' | 'documentary' | 'series'
export type UserRole = 'viewer' | 'filmmaker' | 'admin'
export type SubscriptionPlan = 'monthly' | 'annual'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing'

export interface Film {
  id: string
  title: string
  slug: string
  director: string
  year: number
  country: string
  runtime: number
  logline: string
  synopsis: string
  poster_url: string
  backdrop_url: string
  mux_playback_id: string
  mux_asset_id: string
  access_type: AccessType
  price_cents?: number
  format: FilmFormat
  genres: string[]
  languages: string[]
  tags: string[]
  studio_id: string
  studio?: Studio
  film_cast?: CastMember[]
  tone?: string
  created_at: string
}

export interface CastMember {
  name: string
  role: string
  character?: string
}

export interface Studio {
  id: string
  name: string
  slug: string
  bio: string
  logo_url: string
  banner_url: string
  user_id: string
  film_count?: number
  created_at: string
}

export interface Profile {
  id: string
  email: string
  role: UserRole
  display_name: string
  avatar_url?: string
  stripe_customer_id?: string
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_subscription_id: string
  status: SubscriptionStatus
  plan: SubscriptionPlan
  current_period_end: string
}

export interface MerchItem {
  id: string
  studio_id: string
  name: string
  description: string
  price_cents: number
  image_url: string
  stripe_price_id: string
}

export interface FilmAnalytics {
  film_id: string
  views: number
  watch_time_minutes: number
  completion_rate: number
  revenue_cents: number
  period_start: string
  period_end: string
}

export interface FilterState {
  genre: string[]
  format: string[]
  access: string[]
  lang: string[]
  year: string[]
  runtime: string[]
}

export type SortOption = 'Relevance' | 'Recently added' | 'Most watched' | 'Highest rated' | 'Shortest first' | 'Longest first'
