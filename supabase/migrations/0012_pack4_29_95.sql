-- Pack 4 de las tarjetas aromáticas (16 dic 2026): 29,95 € con envío gratis,
-- en vez de 24,95 € + 4,95 € de envío. El envío se quita en el código
-- (PACKS en lib/retrato.ts). Ejecútalo en el editor SQL de Supabase.

update product_variants set price_cents = 2995 where sku = 'RETRATO-4';
