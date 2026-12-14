-- Gezgin: shared catalogue, real accounts, private favourites and moderated blogs.
begin;

create schema if not exists app_private;
revoke all on schema app_private from public;
grant usage on schema app_private to anon, authenticated, service_role;

create function app_private.bilingual(value jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_typeof(value) = 'object'
    and jsonb_typeof(value->'tr') = 'string' and length(trim(value->>'tr')) > 0
    and jsonb_typeof(value->'en') = 'string' and length(trim(value->>'en')) > 0, false);
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(trim(display_name)) between 2 and 40),
  created_at timestamptz not null default now()
);
-- Roles deliberately live outside user-editable profiles and auth metadata.
create table public.user_roles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin'))
);
create function app_private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles where user_id = (select auth.uid()) and role = 'admin');
$$;
create function app_private.create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_name text;
begin
  v_name := left(trim(coalesce(new.raw_user_meta_data->>'display_name', 'Gezgin')), 40);
  if length(v_name) < 2 then v_name := 'Gezgin'; end if;
  insert into public.profiles(id, display_name) values (new.id, v_name);
  insert into public.user_roles(user_id) values (new.id);
  return new;
end;
$$;
create trigger gezgin_create_profile after insert on auth.users
for each row execute function app_private.create_profile();
-- Include any accounts that were registered before this migration.
insert into public.profiles(id, display_name)
select id, case when length(trim(coalesce(raw_user_meta_data->>'display_name', ''))) >= 2
  then left(trim(raw_user_meta_data->>'display_name'), 40) else 'Gezgin' end
from auth.users on conflict do nothing;
insert into public.user_roles(user_id) select id from public.profiles on conflict do nothing;

create table public.cities (
  id text primary key, name text not null,
  description jsonb not null check (app_private.bilingual(description))
);
create table public.districts (
  id text primary key, city_id text not null references public.cities(id),
  name text not null check (length(trim(name)) between 2 and 80),
  subtitle jsonb not null check (app_private.bilingual(subtitle)),
  description jsonb not null check (app_private.bilingual(description)),
  image text not null check (image like 'https://%'), color text not null,
  sort_order integer not null default 0
);
create table public.categories (
  id text primary key, label jsonb not null check (app_private.bilingual(label)),
  icon text not null, color text not null, background text not null,
  sort_order integer not null default 0
);
create table public.content_sources (
  id text primary key, title text not null, url text not null check (url like 'https://%')
);
create table public.places (
  id text primary key, district_id text not null references public.districts(id),
  name text not null check (length(trim(name)) between 2 and 150),
  description jsonb not null check (app_private.bilingual(description)),
  note jsonb not null check (app_private.bilingual(note)),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  coordinate_accuracy text not null default 'approximate' check (coordinate_accuracy = 'approximate'),
  checked_at date not null, image text not null check (image like 'https://%')
);
create table public.place_categories (
  place_id text references public.places(id) on delete cascade,
  category_id text references public.categories(id) on delete cascade,
  activity jsonb not null check (app_private.bilingual(activity)),
  primary key(place_id, category_id)
);
create table public.place_sources (
  place_id text references public.places(id) on delete cascade,
  source_id text references public.content_sources(id) on delete cascade,
  primary key(place_id, source_id)
);
create table public.district_category_notes (
  district_id text references public.districts(id) on delete cascade,
  category_id text references public.categories(id) on delete cascade,
  note jsonb not null check (app_private.bilingual(note)),
  primary key(district_id, category_id)
);
create table public.home_content (
  id boolean primary key default true check (id),
  greeting jsonb not null check (app_private.bilingual(greeting)),
  title jsonb not null check (app_private.bilingual(title)),
  subtitle jsonb not null check (app_private.bilingual(subtitle)),
  activity_title jsonb not null check (app_private.bilingual(activity_title)),
  activity_subtitle jsonb not null check (app_private.bilingual(activity_subtitle)),
  activity_button jsonb not null check (app_private.bilingual(activity_button)),
  district_id text not null references public.districts(id),
  category_id text not null references public.categories(id)
);

create table public.posts (
  id text primary key default gen_random_uuid()::text,
  author_id uuid references public.profiles(id),
  author_name text not null check (length(trim(author_name)) between 2 and 40),
  title jsonb not null check (app_private.bilingual(title)
    and length(trim(title->>'tr')) between 5 and 100 and length(trim(title->>'en')) between 5 and 100),
  body jsonb not null check (app_private.bilingual(body)
    and length(trim(body->>'tr')) between 30 and 6000 and length(trim(body->>'en')) between 30 and 6000),
  original_language text not null default 'tr' check (original_language in ('tr', 'en')),
  district_ids text[] not null default '{}', category_ids text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected', 'removed')),
  image text not null check (image like 'https://%'),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  published_at timestamptz, reviewed_by uuid references public.profiles(id),
  check (cardinality(district_ids) + cardinality(category_ids) > 0)
);
create table public.moderation_log (
  id bigint generated always as identity primary key,
  post_id text not null, actor_id uuid references public.profiles(id),
  previous_status text, next_status text not null,
  created_at timestamptz not null default now()
);
create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  place_id text references public.places(id) on delete cascade,
  category_id text references public.categories(id) on delete cascade,
  post_id text references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (num_nonnulls(place_id, category_id, post_id) = 1),
  unique(user_id, place_id), unique(user_id, category_id), unique(user_id, post_id)
);
create index posts_author on public.posts(author_id);
create index posts_status on public.posts(status, created_at desc);
create index favorites_owner on public.favorites(user_id);
create index places_district on public.places(district_id);

create function app_private.guard_post() returns trigger
language plpgsql set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_admin boolean := app_private.is_admin();
begin
  if exists (select 1 from unnest(new.district_ids) d where d is null or not exists (select 1 from public.districts where id = d))
    or exists (select 1 from unnest(new.category_ids) c where c is null or not exists (select 1 from public.categories where id = c)) then
    raise exception 'Unknown district or category' using errcode = '23514';
  end if;
  if tg_op = 'UPDATE' then
    if new.id is distinct from old.id or new.author_id is distinct from old.author_id
      or new.created_at is distinct from old.created_at then
      raise exception 'Post identity is immutable' using errcode = '42501';
    end if;
  end if;
  if v_uid is not null and not v_admin then
    if new.author_id is distinct from v_uid then
      raise exception 'Only your own posts may be submitted' using errcode = '42501';
    end if;
    if tg_op = 'INSERT' and new.status <> 'pending' then
      raise exception 'Posts require admin approval' using errcode = '42501';
    end if;
    if tg_op = 'UPDATE' and old.status = 'removed' then
      raise exception 'Removed posts cannot be resubmitted' using errcode = '42501';
    end if;
    if tg_op = 'UPDATE' and new.status <> old.status and new.status <> 'pending' then
      raise exception 'Only admins may moderate posts' using errcode = '42501';
    end if;
    select display_name into new.author_name from public.profiles where id = v_uid;
    new.status := 'pending'; new.published_at := null; new.reviewed_by := null;
  elsif v_uid is not null and v_admin then
    if tg_op = 'INSERT' then
      if new.author_id is distinct from v_uid then
        raise exception 'Cannot impersonate another author' using errcode = '42501';
      end if;
      select display_name into new.author_name from public.profiles where id = v_uid;
      new.status := 'pending'; new.published_at := null; new.reviewed_by := null;
    else
      -- Moderation never rewrites another author's content.
      if row(new.title, new.body, new.district_ids, new.category_ids, new.image, new.original_language, new.author_name)
        is distinct from row(old.title, old.body, old.district_ids, old.category_ids, old.image, old.original_language, old.author_name) then
        if old.author_id is distinct from v_uid then
          raise exception 'Cannot rewrite another author' using errcode = '42501';
        end if;
        new.status := 'pending'; new.published_at := null; new.reviewed_by := null;
      elsif new.status is distinct from old.status then
        if not ((old.status = 'pending' and new.status in ('published', 'rejected'))
          or (old.status = 'published' and new.status = 'removed')) then
          raise exception 'Invalid moderation transition' using errcode = '23514';
        end if;
        new.reviewed_by := v_uid;
        new.published_at := case when new.status = 'published' then now() else null end;
      else
        new.reviewed_by := old.reviewed_by; new.published_at := old.published_at;
      end if;
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger guard_post before insert or update on public.posts
for each row execute function app_private.guard_post();
create function app_private.audit_post() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'DELETE' then
    insert into public.moderation_log(post_id, actor_id, previous_status, next_status)
    values (old.id, auth.uid(), old.status, 'deleted');
    return old;
  end if;
  if new.status is distinct from old.status then
    insert into public.moderation_log(post_id, actor_id, previous_status, next_status)
    values (new.id, auth.uid(), old.status, new.status);
  end if;
  return new;
end;
$$;
create trigger audit_post after update or delete on public.posts
for each row execute function app_private.audit_post();

-- Explicit grants: RLS is mandatory even when requests skip the application UI.
do $$
declare t text;
begin
  foreach t in array array['cities','districts','categories','content_sources','places','place_categories','place_sources','district_category_notes','home_content'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('create policy public_read on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy admin_write on public.%I for all to authenticated using ((select app_private.is_admin())) with check ((select app_private.is_admin()))', t);
  end loop;
end;
$$;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.posts enable row level security;
alter table public.favorites enable row level security;
alter table public.moderation_log enable row level security;
revoke all on public.profiles, public.user_roles, public.posts, public.favorites, public.moderation_log from anon, authenticated;
grant select on public.profiles, public.user_roles to authenticated;
grant update(display_name) on public.profiles to authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts, public.favorites to authenticated;
grant select on public.favorites, public.moderation_log to authenticated;
create policy own_profile on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select app_private.is_admin()));
create policy edit_own_profile on public.profiles for update to authenticated
using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy own_role on public.user_roles for select to authenticated
using (user_id = (select auth.uid()) or (select app_private.is_admin()));
-- No app role receives INSERT/UPDATE/DELETE on user_roles, including admins.
create policy read_posts on public.posts for select to anon, authenticated
using (status = 'published' or author_id = (select auth.uid()) or (select app_private.is_admin()));
create policy submit_own_post on public.posts for insert to authenticated
with check (author_id = (select auth.uid()) and status = 'pending' and reviewed_by is null and published_at is null);
create policy update_post on public.posts for update to authenticated
using (author_id = (select auth.uid()) or (select app_private.is_admin()))
with check ((author_id = (select auth.uid()) and status = 'pending' and reviewed_by is null and published_at is null)
  or (select app_private.is_admin()));
create policy delete_post on public.posts for delete to authenticated
using (author_id = (select auth.uid()) or (select app_private.is_admin()));
create policy read_own_favorites on public.favorites for select to authenticated using (user_id = (select auth.uid()));
create policy insert_own_favorite on public.favorites for insert to authenticated
with check (user_id = (select auth.uid()) and (post_id is null
  or exists (select 1 from public.posts p where p.id = post_id and p.status = 'published')));
create policy delete_own_favorite on public.favorites for delete to authenticated using (user_id = (select auth.uid()));
-- Favourites cannot be reassigned with UPDATE; use delete + insert.
create policy read_moderation_log on public.moderation_log for select to authenticated using ((select app_private.is_admin()));
revoke all on all functions in schema app_private from public;
grant execute on function app_private.is_admin(), app_private.bilingual(jsonb) to anon, authenticated, service_role;
grant all on public.profiles, public.user_roles, public.cities, public.districts, public.categories,
  public.content_sources, public.places, public.place_categories, public.place_sources,
  public.district_category_notes, public.home_content, public.posts, public.favorites, public.moderation_log to service_role;
grant usage, select on sequence public.moderation_log_id_seq to service_role;
commit;
