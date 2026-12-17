-- Rebaja de Reyes del cuadro (17 dic 2026), solo en la página /reyes,
-- para los antiguos clientes. Tres variantes nuevas del mismo producto; la
-- página normal y la home las ocultan (SALE en lib/cuadroJesus.ts), y el
-- servidor deja de aceptarlas cuando termina la rebaja (SALE.endsAt).
-- Mismo esquema que los packs normales: el de 3 cuesta exactamente 2 × el de 1
-- ("Paga 2 y recibe 3"). Ejecútalo en el editor SQL de Supabase.

insert into product_variants (product_id, label, price_cents, currency, sku)
select id, v.label, v.price_cents, 'eur', v.sku
from products,
  (values
    ('1 cuadro · Rebaja Reyes', 2490, 'CUADRO-REBAJA-1'),
    ('2 cuadros · Rebaja Reyes', 3990, 'CUADRO-REBAJA-2'),
    ('3 cuadros · Rebaja Reyes', 4980, 'CUADRO-REBAJA-3')
  ) as v(label, price_cents, sku)
where slug = 'cuadro-jesus'
on conflict (sku) do nothing;

-- Al terminar la rebaja (opcional, el servidor ya las rechaza):
-- update product_variants set active = false where sku like 'CUADRO-REBAJA-%';
