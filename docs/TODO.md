# Velle — TODO

## Las Tarjetas de Don Chucho — test de enero (6–16 ene 2027)

Estado al 16 dic 2026: la página vende solo con pago al recibir (Pack 8 por defecto, 39,95 €; Pack 4 29,95 €; envío gratis), con correo de confirmación y la casilla de ofertas por email. Los 4 anuncios estáticos (2 avatares) están en `Apps/Las Tarjetas de Don Chucho/Ads/Test enero 2027/`. El plan completo está en `docs/marketing/ads-las-tarjetas-de-don-chucho-2027-01.md`.

- [ ] Foto del labrador en el coche para el anuncio 1b. fal.ai se quedó sin saldo el 16 dic. Recargar y lanzar la escena `coche-labrador` (`node --env-file=.env.local scripts/retrato/fal-generate.mjs fotos --escena coche-labrador --tarjetas scripts/retrato/out/card-labrador-alpino.png --n 2`, ≈0,13 $), o generarla en Gemini. Después rehacer la imagen 1b.
- [ ] Montar la campaña en Meta, a mano (el dueño): 1 campaña de ventas, 2 conjuntos a 4,50 €/día, del 6 al 16 de enero, con 2 anuncios cada uno. Los pasos están en el plan.
- [ ] Revisar la campaña por la API (solo lectura) antes del 6 de enero: enlaces, textos, presupuestos y fechas.
- [ ] Durante el test: confirmar por WhatsApp cada pedido contrareembolso y comparar con las compras que cuenta Meta.
- [ ] Al terminar (17 ene): leer CTR, CPM, coste por clic, coste por formulario abierto y coste por pedido de cada avatar. Después, el correo de "confirmar o cancelar" a los que pidieron.
- [x] Enlace de baja (17 dic): página `/baja`, `/api/baja` (también la baja con un clic de Gmail/Hotmail) y tabla `marketing_unsubscribes` (migración 0015, la ejecuta el dueño). Al montar el primer correo de ofertas: `unsubscribeUrl()` en el pie, `unsubscribeHeaders()` en el envío y quitar `unsubscribedEmails()` de la lista (`lib/unsubscribe.ts`).
- [x] Correos "en preparación" y "enviado" adaptados a las tarjetas (17 dic). Falta que el dueño fije el plazo de entrega real (`EDITION.deliveryTime`, hoy "3–5 días laborables" provisional).
- [x] Informes de investigación del 15 dic guardados en git (17 dic).
- [ ] 2.ª ronda: el avatar "Quien regala" y los vídeos del ángulo que gane (guiones en el anexo del plan).

## Cash on delivery (contrareembolso) — live 17 Nov 2026

Built a day early (user's call, 17 Nov). "Pagar al recibir" is the main button; card/Bizum is the white button under it. No surcharge (same price as card). Orders are confirmed by WhatsApp and entered by hand on the warehouse page.

- [ ] Fully automatic WhatsApp message via the WhatsApp Business API (needs Meta business verification + an approved template, 1–5 days). For now the customer can confirm from the thank-you page, and the operator email has a one-tap link with the message already written.
- [ ] Admin button to mark a COD order delivered/paid (or refused) once the courier collects. Today it stays "cod_pending".
- [ ] Meta counts every COD order as a Purchase, refused ones too: compare against WhatsApp-confirmed orders when reading results.

## Abandoned carts (by hand, no discount)

Decided 16 Nov 2026: build it, but after the Navidad campaign analysis.

- In Stripe Checkout (`app/api/checkout/route.ts`), turn on `consent_collection.promotions: "auto"` and `after_expiration.recovery` (`enabled: true`, `allow_promotion_codes: false`). Stripe then shows the marketing-consent checkbox, which Spanish law requires before a reminder email.
- Shorten the session expiry (`expires_at`, 30 min–24 h; e.g. 1 h) so an abandoned cart is known quickly.
- Handle `checkout.session.expired` in the Stripe webhook: store the email (only present if they consented), the recovery URL and the pack they chose, on the `pending_payment` order.
- New admin page "Carritos abandonados": one row per expired checkout with an email, a "Enviar recordatorio" button and a ✓ with the time sent, like `/admin/clients`.
- Reminder email in the same design as the others: "tu cuadro te está esperando" with the recovery link. **No discount code.**
- Sent by hand from the admin for now; consider automating after seeing real cases.

Note: only customers who tick the consent box can be contacted.

**Blocked (found 1 Dec 2026):** Stripe's `consent_collection.promotions` is "only available to US merchants and US customers" (stripe 22.6.2 type docs). Velle is a Dutch seller with Spanish buyers, so Checkout shows no consent box, and without it an expired session keeps no email. The plan above can't work as written. Options put to the user: our own email + consent step before Stripe (adds friction to every card buyer), an optional "podéis escribirme si no termino" box in the COD form, or drop it. Yield is small either way: about 2 abandoned card checkouts and 5 COD forms a week (Nov 2026). **User's call (1 Dec): do nothing for now**; focus on the campaign and the 3 Dec check.

## Server-side purchases to Meta (Conversions API) — parked 18 Nov 2026

Decided 18 Nov 2026: build it ourselves instead of buying a tool like wetracked.io (Shopify-oriented, ~$49–149/month, and "recover 100%" tools usually ignore cookie consent, which isn't legal in Spain).

- Send `Purchase` from the server: in the Stripe webhook (`checkout.session.completed` / `async_payment_succeeded`) and in `app/api/cod/route.ts`.
- **Only for visitors who accepted cookies**: pass the consent choice plus `_fbp`/`_fbc` from the browser at checkout and store them on the order. Nothing is sent for visitors who rejected.
- Same `event_id` as the browser Purchase (e.g. the order number) so Meta dedupes the two.
- Hashed email/phone (SHA-256) for match quality; needs a Conversions API token (Events Manager → dataset 769834309094276 → Settings).
- Worth doing before budgets go up for Black Friday/Navidad: catches purchases the browser misses (ad blockers, Safari, page closed early).
