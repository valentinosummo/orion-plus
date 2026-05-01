-- ============================================================
-- ORION+ — Database Schema
-- Paste this entire file into:
-- Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================


-- ============================================================
-- ENUMS
-- ============================================================

create type user_role       as enum ('viewer', 'filmmaker', 'admin');
create type access_type     as enum ('subscription', 'pay_per_view', 'free', 'ad_supported');
create type film_format     as enum ('feature', 'short', 'documentary', 'series');
create type sub_plan        as enum ('monthly', 'annual');
create type sub_status      as enum ('active', 'canceled', 'past_due', 'trialing');


-- ============================================================
-- PROFILES  (one row per user, linked to auth.users)
-- ============================================================

create table public.profiles (
  id                uuid        primary key references auth.users(id) on delete cascade,
  email             text        not null,
  display_name      text        not null default '',
  role              user_role   not null default 'viewer',
  avatar_url        text,
  stripe_customer_id text,
  created_at        timestamptz not null default now()
);

-- Auto-create a profile whenever someone signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ============================================================
-- STUDIOS  (a filmmaker's channel / label)
-- ============================================================

create table public.studios (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references public.profiles(id) on delete cascade,
  name        text        not null,
  slug        text        not null unique,
  bio         text        not null default '',
  logo_url    text,
  banner_url  text,
  created_at  timestamptz not null default now()
);

create index studios_user_id_idx on public.studios(user_id);


-- ============================================================
-- FILMS
-- ============================================================

create table public.films (
  id               uuid         primary key default gen_random_uuid(),
  studio_id        uuid         not null references public.studios(id) on delete cascade,
  title            text         not null,
  slug             text         not null unique,
  director         text         not null,
  year             smallint     not null,
  country          text         not null default '',
  runtime          smallint     not null,              -- minutes
  logline          text         not null default '',
  synopsis         text         not null default '',
  poster_url       text,
  backdrop_url     text,
  tone             text,                               -- CSS colour for hero gradient
  mux_asset_id     text,
  mux_playback_id  text,
  access_type      access_type  not null default 'subscription',
  price_cents      integer,                            -- PPV only
  stripe_price_id  text,                               -- PPV only
  format           film_format  not null default 'feature',
  genres           text[]       not null default '{}',
  languages        text[]       not null default '{}',
  tags             text[]       not null default '{}',
  film_cast        jsonb        not null default '[]', -- [{name, role, character}]
  published        boolean      not null default false,
  created_at       timestamptz  not null default now()
);

create index films_studio_id_idx  on public.films(studio_id);
create index films_slug_idx       on public.films(slug);
create index films_published_idx  on public.films(published);
create index films_access_idx     on public.films(access_type);
create index films_genres_idx     on public.films using gin(genres);


-- ============================================================
-- SUBSCRIPTIONS
-- ============================================================

create table public.subscriptions (
  id                       uuid        primary key default gen_random_uuid(),
  user_id                  uuid        not null references public.profiles(id) on delete cascade,
  stripe_subscription_id   text        not null unique,
  status                   sub_status  not null default 'active',
  plan                     sub_plan    not null,
  current_period_end       timestamptz,
  created_at               timestamptz not null default now()
);

create index subscriptions_user_id_idx on public.subscriptions(user_id);


-- ============================================================
-- PAY-PER-VIEW PURCHASES
-- ============================================================

create table public.ppv_purchases (
  id                uuid        primary key default gen_random_uuid(),
  user_id           uuid        not null references public.profiles(id) on delete cascade,
  film_id           uuid        not null references public.films(id) on delete cascade,
  stripe_session_id text        not null unique,
  expires_at        timestamptz not null,
  created_at        timestamptz not null default now()
);

create index ppv_user_film_idx on public.ppv_purchases(user_id, film_id);


-- ============================================================
-- WATCHLIST
-- ============================================================

create table public.watchlist (
  user_id    uuid        not null references public.profiles(id) on delete cascade,
  film_id    uuid        not null references public.films(id)    on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, film_id)
);


-- ============================================================
-- MERCH ITEMS
-- ============================================================

create table public.merch_items (
  id              uuid        primary key default gen_random_uuid(),
  studio_id       uuid        not null references public.studios(id) on delete cascade,
  name            text        not null,
  description     text        not null default '',
  price_cents     integer     not null,
  image_url       text,
  stripe_price_id text        not null,
  available       boolean     not null default true,
  created_at      timestamptz not null default now()
);

create index merch_studio_id_idx on public.merch_items(studio_id);


-- ============================================================
-- FILM VIEWS  (for analytics — one row per watch event)
-- ============================================================

create table public.film_views (
  id                   uuid        primary key default gen_random_uuid(),
  film_id              uuid        not null references public.films(id) on delete cascade,
  user_id              uuid        references public.profiles(id) on delete set null,
  watch_time_seconds   integer     not null default 0,
  completed            boolean     not null default false,
  created_at           timestamptz not null default now()
);

create index film_views_film_id_idx on public.film_views(film_id);
create index film_views_user_id_idx on public.film_views(user_id);


-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Keeps data private — users can only see / edit their own rows
-- ============================================================

alter table public.profiles     enable row level security;
alter table public.studios      enable row level security;
alter table public.films        enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ppv_purchases enable row level security;
alter table public.watchlist    enable row level security;
alter table public.merch_items  enable row level security;
alter table public.film_views   enable row level security;

-- profiles: visible to everyone, editable only by owner
create policy "Profiles are public"
  on public.profiles for select using (true);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- studios: readable by all, writable by owner
create policy "Studios are public"
  on public.studios for select using (true);
create policy "Filmmakers can insert studios"
  on public.studios for insert with check (auth.uid() = user_id);
create policy "Filmmakers can update own studio"
  on public.studios for update using (auth.uid() = user_id);

-- films: published films readable by all; drafts only by studio owner
create policy "Published films are public"
  on public.films for select
  using (published = true or studio_id in (
    select id from public.studios where user_id = auth.uid()
  ));
create policy "Studio owners can insert films"
  on public.films for insert
  with check (studio_id in (
    select id from public.studios where user_id = auth.uid()
  ));
create policy "Studio owners can update films"
  on public.films for update
  using (studio_id in (
    select id from public.studios where user_id = auth.uid()
  ));

-- subscriptions: private to each user
create policy "Users see own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);

-- ppv_purchases: private to each user
create policy "Users see own purchases"
  on public.ppv_purchases for select using (auth.uid() = user_id);

-- watchlist: private to each user
create policy "Users manage own watchlist"
  on public.watchlist for all using (auth.uid() = user_id);

-- merch: readable by all, writable by studio owner
create policy "Merch is public"
  on public.merch_items for select using (true);
create policy "Studio owners manage merch"
  on public.merch_items for all
  using (studio_id in (
    select id from public.studios where user_id = auth.uid()
  ));

-- film_views: users can insert their own; studio owners can read
create policy "Users can log views"
  on public.film_views for insert with check (auth.uid() = user_id);
create policy "Studio owners can read views"
  on public.film_views for select
  using (film_id in (
    select f.id from public.films f
    join public.studios s on s.id = f.studio_id
    where s.user_id = auth.uid()
  ));


-- ============================================================
-- HELPER VIEW  (analytics summary per film)
-- ============================================================

create view public.film_analytics as
select
  f.id                                          as film_id,
  f.title,
  f.studio_id,
  count(v.id)                                   as total_views,
  coalesce(sum(v.watch_time_seconds) / 60, 0)  as watch_time_minutes,
  round(
    100.0 * count(v.id) filter (where v.completed)
    / nullif(count(v.id), 0)
  , 1)                                          as completion_rate
from public.films f
left join public.film_views v on v.film_id = f.id
group by f.id, f.title, f.studio_id;


-- ============================================================
-- Done! All tables, policies and triggers are ready.
-- ============================================================
