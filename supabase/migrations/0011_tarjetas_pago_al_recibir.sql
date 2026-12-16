-- Tarjetas aromáticas (16 dic 2026): ya no es preventa, solo pago al recibir,
-- y sin "hechas a mano". Solo cambia la descripción del producto.
-- Ejecútalo en el editor SQL de Supabase después de 0010.

update products
set description = 'Tarjetas aromáticas para colgar con retratos de época de perros y gatos. Primera edición, pago al recibir.'
where slug = 'tarjetas-aromaticas';
