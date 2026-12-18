-- نفّذ هذا الملف في SQL Editor داخل Supabase
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  title text not null check (char_length(title) between 2 and 80),
  description text not null check (char_length(description) between 10 and 2000),
  category text not null default 'أكشن',
  cover_url text,
  version text not null,
  file_size text,
  android_min text default 'Android 8+',
  apk_url text not null check (apk_url ~* '^https://github\.com/'),
  accent text default '#8b5cf6' check (accent ~ '^#[0-9a-fA-F]{6}$'),
  featured boolean default false,
  downloads_count integer not null default 0,
  created_at timestamptz default now()
);

create index if not exists games_created_at_idx on public.games (created_at desc);

alter table public.games enable row level security;

drop policy if exists "Public games are readable" on public.games;
create policy "Public games are readable"
on public.games for select
using (true);

-- الإدخال/التعديل/الحذف تتم من API باستخدام service role، لذلك لا توجد سياسات عامة لها.

-- دالة زيادة عدّاد التنزيلات (آمنة: تزيد 1 فقط ولا تعدّل شيئاً آخر)
create or replace function public.increment_downloads(game_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.games set downloads_count = downloads_count + 1 where slug = game_slug;
$$;

revoke all on function public.increment_downloads(text) from public;
grant execute on function public.increment_downloads(text) to anon, authenticated;

-- إن كان الجدول موجوداً من قبل، شغّل هذه الأوامر للترقية:
-- alter table public.games alter column downloads_count set not null;
-- (ثم أنشئ الدالة أعلاه)
