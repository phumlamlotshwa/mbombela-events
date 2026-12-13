-- Step 0: organisers, events and ticket types.
-- Orders, tickets and customer profiles come later, with accounts and payments.

create type event_status as enum ('draft', 'pending_review', 'published', 'cancelled');

-- Keeps updated_at current on every edit.
create function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Organisers -----------------------------------------------------------------

create table organisers (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name        text not null,
  bio         text,
  verified    boolean not null default false,
  -- The person who manages this organiser. Filled in once organiser accounts exist.
  owner_id    uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger organisers_updated_at before update on organisers
  for each row execute function set_updated_at();

-- Events ---------------------------------------------------------------------

create table events (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9-]+$'),
  organiser_id     uuid not null references organisers (id) on delete restrict,
  title            text not null check (length(title) between 3 and 120),
  category         text not null,
  description      text,
  good_to_know     text[] not null default '{}',
  starts_at        timestamptz not null,
  venue            text not null,
  city             text not null,
  cover_image_url  text,
  status           event_status not null default 'draft',
  is_featured      boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index events_starts_at_idx on events (starts_at);
create index events_status_idx on events (status);
create index events_city_idx on events (city);
create index events_category_idx on events (category);

create trigger events_updated_at before update on events
  for each row execute function set_updated_at();

-- Ticket types ---------------------------------------------------------------
-- Prices are stored in cents (R450 = 45000) so totals never have rounding errors.

create table ticket_types (
  id           uuid primary key default gen_random_uuid(),
  event_id     uuid not null references events (id) on delete cascade,
  code         text not null check (code ~ '^[a-z0-9-]+$'),
  name         text not null,
  description  text,
  price_cents  integer not null check (price_cents >= 0),
  quantity     integer not null check (quantity >= 0),
  sold         integer not null default 0 check (sold >= 0),
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (event_id, code),
  check (sold <= quantity)
);

create index ticket_types_event_idx on ticket_types (event_id);

create trigger ticket_types_updated_at before update on ticket_types
  for each row execute function set_updated_at();

-- Listing view for the homepage and discovery page ---------------------------
-- One row per event with its organiser, lowest available price and tickets left.
-- security_invoker makes the view follow the same access rules as the tables.

create view event_listings with (security_invoker = true) as
select
  e.id,
  e.slug,
  e.title,
  e.category,
  e.starts_at,
  e.venue,
  e.city,
  e.cover_image_url,
  e.is_featured,
  o.name as organiser_name,
  coalesce(
    min(t.price_cents) filter (where t.quantity > t.sold),
    min(t.price_cents)
  ) as from_price_cents,
  coalesce(sum(t.quantity - t.sold), 0)::int as tickets_left,
  coalesce(sum(t.quantity), 0)::int as capacity
from events e
join organisers o on o.id = e.organiser_id
left join ticket_types t on t.event_id = e.id
where e.status = 'published'
group by e.id, o.name;

-- Access rules (Row Level Security) ------------------------------------------
-- Visitors can only read published events and what belongs to them.
-- There are no insert/update/delete policies yet, so nobody can change data
-- through the public API. Organisers and admins get write access in later steps.

alter table organisers enable row level security;
alter table events enable row level security;
alter table ticket_types enable row level security;

create policy "Anyone can read organiser profiles"
  on organisers for select
  using (true);

create policy "Anyone can read published events"
  on events for select
  using (status = 'published');

create policy "Anyone can read ticket types of published events"
  on ticket_types for select
  using (
    exists (
      select 1 from events e
      where e.id = ticket_types.event_id
        and e.status = 'published'
    )
  );