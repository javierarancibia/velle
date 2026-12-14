-- Producto de la preventa: nombre y URL genéricos en la base de datos, y
-- packs "Pack 8" / "Pack 4" (15 dic 2026). La marca que ve el cliente en la
-- web se define en el código (lib/retrato.ts), no aquí.
-- Ejecútalo en el editor SQL de Supabase después de 0009. Aún no hay pedidos
-- de este producto, así que no hay nada más que migrar.

update products
set slug = 'tarjetas-aromaticas',
    name = 'Tarjetas aromáticas',
    description = 'Tarjetas aromáticas para colgar con retratos de época de perros y gatos. Hechas a mano bajo pedido. Primera edición en preventa.'
where slug = 'retrato-mascota';

update product_variants set label = 'Pack 8' where sku = 'RETRATO-8';
update product_variants set label = 'Pack 4' where sku = 'RETRATO-4';
