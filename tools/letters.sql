-- Type Instrument: a letter opens only for someone who has its link. Nobody can list, change or delete letters.
-- Run once in Supabase, SQL Editor. All or nothing: if any line fails, nothing changes. No letter is touched.
begin;

create or replace function public.get_letter(letter_id text) returns json
language sql stable security definer set search_path = '' as $$
  select to_json(l.payload) from public.letters l where l.id::text = letter_id;
$$;

create or replace function public.save_letter(letter jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare new_id text;
begin
  if letter is null or jsonb_typeof(letter) <> 'object' or length(letter::text) > 2000000 then
    raise exception 'This is not a letter';
  end if;
  insert into public.letters (payload) values (letter) returning id::text into new_id;
  return new_id;
end;
$$;

revoke all on function public.get_letter(text), public.save_letter(jsonb) from public;
grant execute on function public.get_letter(text), public.save_letter(jsonb) to anon, authenticated;

alter table public.letters enable row level security;
revoke all on table public.letters from public, anon, authenticated;

notify pgrst, 'reload schema';
commit;

select count(*) as letters_still_here from public.letters;
