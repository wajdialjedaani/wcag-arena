-- WCAG Arena: leaderboard database for Supabase.
-- Paste this whole file into Supabase → SQL Editor → New query → Run. Safe to run again.
--
-- Privacy model: both tables have Row Level Security switched on with NO policies,
-- so the public (anon/publishable) key cannot read or write them directly.
-- The website can only call the three functions below. Emails and phone numbers are
-- never returned to the browser; you can see them in Table Editor → players.

create extension if not exists pgcrypto;

create table if not exists public.players (
  id           uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 2 and 40),
  email        text not null unique,
  phone        text not null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.scores (
  id          bigint generated always as identity primary key,
  player_id   uuid not null references public.players(id) on delete cascade,
  mode        text not null,
  correct     int  not null,
  total       int  not null,
  score       int  not null,
  duration_ms int  not null,
  created_at  timestamptz not null default now()
);
create index if not exists scores_mode_idx on public.scores (mode, player_id);

-- Allowed challenges: code (all four POUR principles), code-p/o/u/r (one principle each), ui.
alter table public.scores drop constraint if exists scores_mode_check;
alter table public.scores add constraint scores_mode_check
  check (mode in ('code', 'code-p', 'code-o', 'code-u', 'code-r', 'ui', 'ui-p', 'ui-o', 'ui-u', 'ui-r'));

alter table public.players enable row level security;
alter table public.scores  enable row level security;
revoke all on public.players, public.scores from anon, authenticated;

-- Register or update a player (matched by email). Returns the player's id.
create or replace function public.register_player(p_name text, p_email text, p_phone text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id    uuid;
  v_name  text := btrim(p_name);
  v_email text := lower(btrim(p_email));
  v_phone text := btrim(p_phone);
  v_digits int := char_length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'));
begin
  if v_name is null or char_length(v_name) not between 2 and 40 then
    raise exception 'Display name must be 2 to 40 characters';
  end if;
  if v_email is null or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(v_email) > 254 then
    raise exception 'Invalid email address';
  end if;
  if v_phone is null or v_phone !~ '^\+?[0-9 ()-]+$' or v_digits not between 7 and 15 then
    raise exception 'Invalid phone number';
  end if;

  insert into public.players (display_name, email, phone)
  values (v_name, v_email, v_phone)
  on conflict (email) do update
    set display_name = excluded.display_name,
        phone        = excluded.phone,
        updated_at   = now()
  returning id into v_id;

  return v_id;
end;
$$;

-- Save one finished round. The score is computed here, not trusted from the browser.
create or replace function public.submit_score(
  p_player uuid, p_mode text, p_correct int, p_total int, p_duration_ms int)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_mode not in ('code', 'code-p', 'code-o', 'code-u', 'code-r', 'ui', 'ui-p', 'ui-o', 'ui-u', 'ui-r') then raise exception 'Unknown challenge'; end if;
  if p_total <> 10 or p_correct < 0 or p_correct > p_total then raise exception 'Invalid score'; end if;
  if p_duration_ms < 10000 or p_duration_ms > 86400000 then raise exception 'Invalid round time'; end if;
  if not exists (select 1 from public.players where id = p_player) then raise exception 'Unknown player'; end if;
  if exists (select 1 from public.scores where player_id = p_player and created_at > now() - interval '10 seconds') then
    raise exception 'Please wait a moment before submitting again';
  end if;

  insert into public.scores (player_id, mode, correct, total, score, duration_ms)
  values (p_player, p_mode, p_correct, p_total, p_correct * 10, p_duration_ms);
end;
$$;

-- Public leaderboard: best round per player. Never exposes email, phone or ids.
create or replace function public.get_leaderboard(p_mode text, p_me uuid default null, p_limit int default 100)
returns table (
  rank         bigint,
  display_name text,
  best_score   int,
  best_time_ms int,
  attempts     bigint,
  last_played  timestamptz,
  is_me        boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with best as (
    select distinct on (s.player_id) s.player_id, s.score, s.duration_ms
    from public.scores s
    where s.mode = p_mode
    order by s.player_id, s.score desc, s.duration_ms asc
  ),
  agg as (
    select s.player_id, count(*) as attempts, max(s.created_at) as last_played
    from public.scores s
    where s.mode = p_mode
    group by s.player_id
  )
  select rank() over (order by b.score desc, b.duration_ms asc) as rank,
         p.display_name,
         b.score,
         b.duration_ms,
         a.attempts,
         a.last_played,
         coalesce(p.id = p_me, false) as is_me
  from best b
  join agg a on a.player_id = b.player_id
  join public.players p on p.id = b.player_id
  order by 1, p.display_name
  limit least(greatest(coalesce(p_limit, 100), 1), 500);
$$;

revoke all on function public.register_player(text, text, text) from public;
revoke all on function public.submit_score(uuid, text, int, int, int) from public;
revoke all on function public.get_leaderboard(text, uuid, int) from public;
grant execute on function public.register_player(text, text, text) to anon, authenticated;
grant execute on function public.submit_score(uuid, text, int, int, int) to anon, authenticated;
grant execute on function public.get_leaderboard(text, uuid, int) to anon, authenticated;

-- Handy view for the organiser (not reachable with the public key):
create or replace view public.organiser_results
with (security_invoker = true) as
  select p.display_name, p.email, p.phone, s.mode, max(s.score) as best_score, count(*) as rounds, max(s.created_at) as last_played
  from public.scores s join public.players p on p.id = s.player_id
  group by p.display_name, p.email, p.phone, s.mode;
revoke all on public.organiser_results from anon, authenticated;
