-- A removed story cannot re-enter moderation, even when its author is an admin.
-- Apply this migration once to existing projects; never replay the base schema.
begin;
create function app_private.prevent_removed_post_updates() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.status = 'removed' and auth.uid() is not null then
    raise exception 'Removed posts cannot be resubmitted' using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function app_private.prevent_removed_post_updates() from public;
create trigger prevent_removed_post_updates before update on public.posts
for each row execute function app_private.prevent_removed_post_updates();
commit;
