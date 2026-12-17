-- Bajas de los emails de ofertas (17 dic 2026). Una fila por email (en
-- minúsculas) que pidió la baja desde el enlace de un email (/baja) o con el
-- botón "Cancelar suscripción" de Gmail/Hotmail. Antes de mandar cualquier
-- oferta, quita estos emails de la lista (lib/unsubscribe.ts). Se guarda
-- para siempre: quien se da de baja no vuelve a recibir ofertas aunque haga
-- otro pedido con la casilla marcada, salvo que nos lo pida.
-- Ejecútalo en el editor SQL de Supabase ANTES de publicar el código.

create table if not exists marketing_unsubscribes (
  email text primary key,
  unsubscribed_at timestamptz not null default now()
);

alter table marketing_unsubscribes enable row level security;
