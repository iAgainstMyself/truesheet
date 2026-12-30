create table if not exists waitlist_signups (
  id bigserial primary key,
  email text not null unique,
  name text,
  created_at timestamptz not null default now()
);

create table if not exists admin_sessions (
  token text primary key,
  expires_at timestamptz not null
);
