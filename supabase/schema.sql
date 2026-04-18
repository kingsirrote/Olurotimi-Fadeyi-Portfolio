-- ═══════════════════════════════════════════════════
-- OLUROTIMI FADEYI PORTFOLIO — DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- ═══════════════════════════════════════════════════

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── BLOG POSTS ───────────────────────────────────
create table if not exists blog_posts (
  id            uuid primary key default uuid_generate_v4(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  title         text not null,
  slug          text not null unique,
  excerpt       text,
  content       text,
  cover_image_url text,
  category      text not null default 'Design',
  read_time     text not null default '5 min read',
  published     boolean not null default false,
  featured      boolean not null default false
);

-- ─── CASE STUDIES ─────────────────────────────────
create table if not exists case_studies (
  id                uuid primary key default uuid_generate_v4(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  title             text not null,
  slug              text not null unique,
  client            text,
  category          text not null default 'Brand Identity',
  year              text,
  duration          text,
  excerpt           text,
  content           text,
  cover_image_url   text,
  result_1_num      text,
  result_1_label    text,
  result_2_num      text,
  result_2_label    text,
  result_3_num      text,
  result_3_label    text,
  published         boolean not null default false,
  featured          boolean not null default false
);

-- ─── PORTFOLIO ITEMS ──────────────────────────────
create table if not exists portfolio_items (
  id          uuid primary key default uuid_generate_v4(),
  created_at  timestamptz not null default now(),
  title       text not null,
  category    text not null,
  description text,
  image_url   text,
  sort_order  integer not null default 0,
  published   boolean not null default true
);

-- ─── AUTO-UPDATE updated_at ───────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger blog_posts_updated_at
  before update on blog_posts
  for each row execute function update_updated_at();

create trigger case_studies_updated_at
  before update on case_studies
  for each row execute function update_updated_at();

-- ─── ROW LEVEL SECURITY ───────────────────────────
alter table blog_posts enable row level security;
alter table case_studies enable row level security;
alter table portfolio_items enable row level security;

-- Public can read published content
create policy "Public can read published blog posts"
  on blog_posts for select
  using (published = true);

create policy "Public can read published case studies"
  on case_studies for select
  using (published = true);

create policy "Public can read published portfolio items"
  on portfolio_items for select
  using (published = true);

-- Service role can do everything (used by admin API routes)
create policy "Service role full access blog"
  on blog_posts for all
  using (true) with check (true);

create policy "Service role full access case studies"
  on case_studies for all
  using (true) with check (true);

create policy "Service role full access portfolio"
  on portfolio_items for all
  using (true) with check (true);

-- ─── STORAGE BUCKET ───────────────────────────────
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict do nothing;

create policy "Public read portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Service role upload portfolio media"
  on storage.objects for insert
  using (bucket_id = 'portfolio-media');

create policy "Service role delete portfolio media"
  on storage.objects for delete
  using (bucket_id = 'portfolio-media');

-- ─── SEED PORTFOLIO ITEMS ─────────────────────────
insert into portfolio_items (title, category, description, sort_order) values
('PalmPay Brand Identity', 'brand', 'Full brand identity refresh and visual system design for PalmPay — Nigeria''s leading digital payments platform.', 1),
('Domino''s Pizza Nigeria Campaign', 'campaign', 'Multi-platform campaign that drove significant measurable uplift in brand engagement across social, digital, and in-store.', 2),
('inDrive Motion Campaign', 'motion', 'Motion graphics and animated assets for inDrive Nigeria''s awareness and user acquisition campaigns.', 3),
('SourceMFB Brand Identity', 'brand', 'Complete brand identity design for SourceMFB — a microfinance institution. Identity system and full communication materials.', 4),
('Glovo Nigeria Campaign', 'campaign', 'Social media campaign and digital asset production for Glovo Nigeria across multiple platform formats.', 5),
('Tango Fuel Card Digital Ads', 'digital', 'Performance-focused digital ad creative for Tango Fuel Card designed for conversion across Meta and Google.', 6),
('Subify Brand Animation', 'motion', 'Brand animation and motion identity for Subify — animated logo, transition system, and social motion templates.', 7),
('Waves Luxury Identity', 'brand', 'Luxury lifestyle brand identity for Waves — logo, editorial design, packaging, and premium print applications.', 8),
('Ozioma Platform', 'digital', 'Personal venture. Full brand identity, digital experience, and visual system for Ozioma — a fashion marketplace platform.', 9);
