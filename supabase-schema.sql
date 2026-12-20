-- Koreodans bulut kaydı. Supabase > SQL Editor içine yapıştırıp "Run" deyin.
create table if not exists public.projects (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null default 'koreografi',
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint projects_size check (pg_column_size(data) < 2000000)
);
create index if not exists projects_user_idx on public.projects(user_id);

alter table public.projects enable row level security;

create policy "kendi projelerini oku" on public.projects for select to authenticated using ((select auth.uid()) = user_id);
create policy "kendi projesini ekle" on public.projects for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "kendi projesini güncelle" on public.projects for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "kendi projesini sil" on public.projects for delete to authenticated using ((select auth.uid()) = user_id);

-- Uygulama içinden "Hesabımı sil" için
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
