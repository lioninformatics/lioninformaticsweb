create table if not exists public.project_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null default 'lioninformatics-web',
  name text not null,
  company text not null,
  email text not null,
  phone text,
  role text,
  sector text not null,
  company_size text,
  project_types text[] not null default '{}',
  objective text not null,
  current_situation text,
  integrations text[] not null default '{}',
  platforms text[] not null default '{}',
  users_count text,
  urgency text,
  budget text,
  timeline text not null,
  has_rfp boolean not null default false,
  message text not null,
  metadata jsonb not null default '{}'::jsonb
);

alter table public.project_leads enable row level security;

create index if not exists project_leads_created_at_idx
  on public.project_leads (created_at desc);

create index if not exists project_leads_sector_idx
  on public.project_leads (sector);

create index if not exists project_leads_email_idx
  on public.project_leads (email);
