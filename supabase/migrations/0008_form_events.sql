-- Anonymous count of what happens inside the pay-on-delivery form, added
-- 23 Nov 2026, to see where people give up (e.g. at the email field).
-- No identifiers and no form values: only field NAMES and counts.
--   attempt       = random id made in the browser each time the form opens, so
--                   the events of one attempt can be grouped. Not stored on the
--                   device and not linked to the order or the person.
--   event         = opened | invalid | closed | left | sent
--                   invalid: a submit was blocked (browser or server check)
--                   closed:  ×, tap outside or Escape
--                   left:    the page was hidden (app switch, tab closed);
--                            can repeat, and can be followed by sent
--   last_field    = name of the last field typed in (e.g. 'email')
--   fields_filled = how many fields had something in them
--   invalid_fields= comma-separated names of the fields that failed ('email,phone')
--   pack          = 1, 2 or 3 cuadros in the form at the time
--   from_ad       = the page URL had Meta's fbclid
-- Run this in the Supabase SQL editor after 0007.

create table if not exists form_events (
  id              bigint generated always as identity primary key,
  created_at      timestamptz not null default now(),
  attempt         uuid not null,
  event           text not null check (event in ('opened','invalid','closed','left','sent')),
  last_field      text,
  fields_filled   smallint,
  invalid_fields  text,
  pack            smallint,
  from_ad         boolean not null default false
);

create index if not exists form_events_created_at_idx on form_events(created_at);
create index if not exists form_events_attempt_idx on form_events(attempt);

-- Only the server (service role) reads or writes it.
alter table form_events enable row level security;
