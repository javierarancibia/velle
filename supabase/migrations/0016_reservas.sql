-- Reservas sin pagar (17 dic 2026), para los tests de demanda de enero
-- (Pimpi y las tarjetas de Don Chucho). El producto aún no existe:
-- quien reserva deja su WhatsApp y le escribimos con el enlace de pago
-- cuando haya stock. Una fila por reserva; el precio y el pack salen del
-- código del servidor (lib/reservations.ts), nunca del navegador.
-- Ejecútalo en el editor SQL de Supabase ANTES de publicar el código.

create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  product_slug text not null,
  sku text not null,
  pack_label text not null,
  price_cents integer not null,
  currency text not null default 'eur',
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  marketing_consent_at timestamptz,
  marketing_consent_text text,
  -- utm_source, utm_campaign, utm_content… de la URL, para saber qué anuncio la trajo.
  utm jsonb,
  -- Lo que se eligió además del pack, p. ej. {"design": "labrador"} en las tarjetas.
  details jsonb,
  -- contacted_at: cuando le escribimos con el enlace de pago; status: reserved | paid | canceled.
  contacted_at timestamptz,
  status text not null default 'reserved'
);

create index if not exists reservations_product_created_idx on reservations (product_slug, created_at desc);

-- Por si la tabla ya se creó sin la columna details.
alter table reservations add column if not exists details jsonb;

alter table reservations enable row level security;
