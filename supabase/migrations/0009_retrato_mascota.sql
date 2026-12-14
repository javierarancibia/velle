-- "Retrato de tu mascota": preventa de ambientadores vintage por raza
-- (test de demanda, 6-16 de enero de 2027). Ejecútalo en el editor SQL de
-- Supabase después de 0008.
--
-- Precios finales con envío gratis. Diseños hechos de antemano por raza (sin
-- nombre). El diseño elegido y la casilla de preventa se guardan en
-- orders.personalization con kind = 'retrato-mascota'.

-- SKU por variante, para el CSV de producción y el píxel de Meta.
alter table product_variants add column if not exists sku text unique;

insert into products (slug, name, description) values
  ('retrato-mascota', 'Retrato de tu mascota',
   'Ambientadores aromáticos vintage con la ilustración de tu raza de perro o gato. Hechos a mano bajo pedido. Primera edición en preventa.')
on conflict (slug) do nothing;

insert into product_variants (product_id, label, price_cents, currency, sku)
select id, v.label, v.price_cents, 'eur', v.sku
from products,
  (values
    ('Retrato 8', 3995, 'RETRATO-8'),  -- por defecto, "Mejor valor"
    ('Retrato 4', 2495, 'RETRATO-4')
  ) as v(label, price_cents, sku)
where slug = 'retrato-mascota'
on conflict (sku) do nothing;
