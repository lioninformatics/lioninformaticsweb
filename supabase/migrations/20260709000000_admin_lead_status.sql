alter table public.project_leads
  add column if not exists status text not null default 'new',
  add column if not exists read_at timestamptz,
  add column if not exists updated_at timestamptz not null default now();

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'project_leads_status_check'
  ) then
    alter table public.project_leads
      add constraint project_leads_status_check
      check (status in ('new', 'reviewing', 'contacted', 'closed'));
  end if;
end $$;

create index if not exists project_leads_status_created_at_idx
  on public.project_leads (status, created_at desc);
