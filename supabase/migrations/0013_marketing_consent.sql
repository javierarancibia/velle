-- Consentimiento para emails de ofertas (16 dic 2026). Casilla sin marcar en
-- el formulario de pago al recibir de las tarjetas aromáticas; solo cuenta si
-- el cliente deja su email. Guardamos cuándo y el texto exacto que aceptó,
-- para poder demostrar el consentimiento (RGPD art. 7, LSSI art. 21).
-- Ejecútalo en el editor SQL de Supabase ANTES de publicar el código.

alter table orders
  add column if not exists marketing_consent_at timestamptz,
  add column if not exists marketing_consent_text text;
