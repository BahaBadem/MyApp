-- Run only against a test project after schema + seed. All fixtures roll back.
-- Uses real database roles and policies; this is not a UI permission test.
begin;
create function pg_temp.assert_true(ok boolean, message text) returns void
language plpgsql as $$ begin if ok is distinct from true then raise exception 'FAIL: %', message; end if; end; $$;
insert into auth.users(id, email, raw_user_meta_data) values
('00000000-0000-0000-0000-000000000011', 'policy-a@example.test', '{"display_name":"User A", "role":"admin"}'),
('00000000-0000-0000-0000-000000000012', 'policy-b@example.test', '{"display_name":"User B"}'),
('00000000-0000-0000-0000-000000000013', 'policy-admin@example.test', '{"display_name":"Admin"}');
select pg_temp.assert_true((select role = 'user' from public.user_roles where user_id = '00000000-0000-0000-0000-000000000011'), 'metadata must not grant admin');
update public.user_roles set role = 'admin' where user_id = '00000000-0000-0000-0000-000000000013';
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000011', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000011","role":"authenticated"}', true);
insert into public.favorites(user_id, place_id) values ('00000000-0000-0000-0000-000000000011', 'moda');
select pg_temp.assert_true((select count(*) = 1 from public.favorites), 'A can read own favourite');
insert into public.favorites(category_id) values ('cycling');
select pg_temp.assert_true((select count(*) = 2 from public.favorites), 'A can save places and activities');
do $$ begin
  begin update public.user_roles set role = 'admin' where user_id = auth.uid(); raise exception 'role escalation succeeded'; exception when insufficient_privilege then null; end;
end; $$;
update public.home_content set title = '{"tr":"sahte","en":"fake"}';
select pg_temp.assert_true((select title->>'tr' <> 'sahte' from public.home_content), 'user cannot edit home');
insert into public.posts(id, author_id, author_name, title, body, district_ids, image)
values ('gezgin-policy-test-post', auth.uid(), 'Spoofed Name', '{"tr":"Yeni gezi","en":"New trip"}', jsonb_build_object('tr',repeat('a',40),'en',repeat('b',40)), array['kadikoy'], 'https://example.com/test.jpg');
select pg_temp.assert_true((select status = 'pending' and author_name = 'User A' and reviewed_by is null from public.posts where id = 'gezgin-policy-test-post'), 'new story is pending with verified author');
do $$ begin
  begin update public.posts set status = 'published' where id = 'gezgin-policy-test-post'; raise exception 'self publication succeeded'; exception when insufficient_privilege then null; end;
  begin insert into public.posts(author_id,author_name,title,body,district_ids,image,status) values (auth.uid(),'User A','{"tr":"Yeni gezi","en":"New trip"}',jsonb_build_object('tr',repeat('a',40),'en',repeat('b',40)),array['kadikoy'],'https://example.com/test.jpg','published'); raise exception 'published insert succeeded'; exception when insufficient_privilege then null; end;
  begin insert into public.favorites(user_id,place_id) values ('00000000-0000-0000-0000-000000000012','moda'); raise exception 'other favourite write succeeded'; exception when insufficient_privilege then null; end;
  begin insert into public.favorites(place_id) values ('moda'); raise exception 'duplicate favourite succeeded'; exception when unique_violation then null; end;
  begin insert into public.favorites(post_id) values ('gezgin-policy-test-post'); raise exception 'pending story saved'; exception when insufficient_privilege then null; end;
  begin update public.posts set district_ids = array['unknown-area'] where id = 'gezgin-policy-test-post'; raise exception 'unknown tag accepted'; exception when check_violation then null; end;
end; $$;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000012', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000012","role":"authenticated"}', true);
select pg_temp.assert_true((select count(*) = 0 from public.favorites), 'B cannot see A favourites');
delete from public.favorites where user_id = '00000000-0000-0000-0000-000000000011';
select pg_temp.assert_true((select count(*) = 0 from public.posts where id = 'gezgin-policy-test-post'), 'B cannot see pending story');
delete from public.posts where id = 'gezgin-policy-test-post';
set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select set_config('request.jwt.claims', '{"role":"anon"}', true);
select pg_temp.assert_true((select count(*) > 0 from public.districts), 'guest can read areas');
select pg_temp.assert_true((select count(*) = 0 from public.posts where id = 'gezgin-policy-test-post'), 'guest cannot see pending story');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000013', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000013","role":"authenticated"}', true);
select pg_temp.assert_true((select count(*) = 0 from public.favorites), 'admin cannot read A favourites');
select pg_temp.assert_true((select count(*) = 1 from public.posts where id = 'gezgin-policy-test-post'), 'admin can review pending story');
update public.posts set status = 'published' where id = 'gezgin-policy-test-post';
select pg_temp.assert_true((select reviewed_by = auth.uid() and published_at is not null from public.posts where id = 'gezgin-policy-test-post'), 'approval records reviewer');
update public.home_content set title = '{"tr":"Admin başlığı","en":"Admin title"}';
select pg_temp.assert_true((select title->>'en' = 'Admin title' from public.home_content), 'admin can edit home');
do $$ begin
  begin update public.posts set body = jsonb_build_object('tr',repeat('x',40),'en',repeat('x',40)) where id = 'gezgin-policy-test-post'; raise exception 'admin rewrote another author'; exception when insufficient_privilege then null; end;
  begin update public.user_roles set role = 'admin' where user_id = '00000000-0000-0000-0000-000000000012'; raise exception 'admin app role escalated account'; exception when insufficient_privilege then null; end;
end; $$;
set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select set_config('request.jwt.claims', '{"role":"anon"}', true);
select pg_temp.assert_true((select count(*) = 1 from public.posts where id = 'gezgin-policy-test-post'), 'guest sees approved story');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000012', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000012","role":"authenticated"}', true);
with changed as (
  update public.posts set title = '{"tr":"B changed it","en":"B changed it"}'
  where id = 'gezgin-policy-test-post' returning id
) select pg_temp.assert_true((select count(*) = 0 from changed), 'B cannot edit A published story');
with deleted as (
  delete from public.posts where id = 'gezgin-policy-test-post' returning id
) select pg_temp.assert_true((select count(*) = 0 from deleted), 'B cannot delete A published story');
insert into public.favorites(post_id) values ('gezgin-policy-test-post');
select pg_temp.assert_true((select count(*) = 1 from public.favorites), 'B can save approved story');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000011', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000011","role":"authenticated"}', true);
select pg_temp.assert_true((select count(*) = 2 from public.favorites), 'B could not delete A favourites');
update public.posts set body = jsonb_build_object('tr',repeat('c',40),'en',repeat('d',40)) where id = 'gezgin-policy-test-post';
select pg_temp.assert_true((select status = 'pending' and published_at is null and reviewed_by is null from public.posts where id = 'gezgin-policy-test-post'), 'editing requires approval again');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000013', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000013","role":"authenticated"}', true);
update public.posts set status = 'rejected' where id = 'gezgin-policy-test-post';
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000011', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000011","role":"authenticated"}', true);
update public.posts set body = jsonb_build_object('tr',repeat('e',40),'en',repeat('f',40)) where id = 'gezgin-policy-test-post';
select pg_temp.assert_true((select status = 'pending' and reviewed_by is null from public.posts where id = 'gezgin-policy-test-post'), 'rejected story can be revised and resubmitted');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000013', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000013","role":"authenticated"}', true);
update public.posts set status = 'published' where id = 'gezgin-policy-test-post';
update public.posts set status = 'removed' where id = 'gezgin-policy-test-post';
select pg_temp.assert_true((select count(*) >= 4 from public.moderation_log where post_id = 'gezgin-policy-test-post'), 'publication changes are audited');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000011', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000011","role":"authenticated"}', true);
do $$ begin
  begin update public.posts set status = 'pending' where id = 'gezgin-policy-test-post'; raise exception 'removed story resubmitted'; exception when insufficient_privilege then null; end;
end; $$;
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000013', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000013","role":"authenticated"}', true);
insert into public.posts(id, author_id, author_name, title, body, category_ids, image)
values ('gezgin-admin-own-test', auth.uid(), 'Admin', '{"tr":"Admin story","en":"Admin story"}', jsonb_build_object('tr',repeat('a',40),'en',repeat('b',40)), array['cycling'], 'https://example.com/test.jpg');
update public.posts set status = 'published' where id = 'gezgin-admin-own-test';
update public.posts set status = 'removed' where id = 'gezgin-admin-own-test';
do $$ begin
  begin update public.posts set title = '{"tr":"Admin edits own story","en":"Admin edits own story"}' where id = 'gezgin-admin-own-test'; raise exception 'admin resubmitted removed story'; exception when insufficient_privilege then null; end;
end; $$;
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000011', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000011","role":"authenticated"}', true);
delete from public.posts where id = 'gezgin-policy-test-post';
select pg_temp.assert_true((select count(*) = 0 from public.posts where id = 'gezgin-policy-test-post'), 'author can delete own removed story');
delete from public.favorites where category_id = 'cycling';
select pg_temp.assert_true((select count(*) = 1 from public.favorites), 'A can remove own activity favourite');
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000012', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-000000000012","role":"authenticated"}', true);
select pg_temp.assert_true((select count(*) = 0 from public.favorites), 'deleted story removes dependent favourites');
rollback;
\echo 'PASS: guest, user A/B, admin, publication, ownership and role rules'
