# Meta campaign log — Navidad 2026

Ad account `1430261881584204` ("Campañas España 1"), Page `240467412489394`, Instagram `17841465204808383`, pixel `769834309094276`. Plan: [navidad-2026-campaign-report.md](navidad-2026-campaign-report.md).

## 2026-10-26 — Phase 1 (Test) built, everything PAUSED

Campaign `ES_TEST_PROSPECCION_NAV26` — `120248693572350534`. Sales objective, purchase optimisation, ad set budgets (ABO), 5 €/ad set/day, start 2 Nov 2026 00:00 (Madrid). Spain, ages 25+ hard / 25–65 suggested, Advantage+ audience and placements on. DSA beneficiary and payor: "Velle".

| Ad set / ad | Ad set ID | Ad ID | Creative ID | Video | Angle |
| --- | --- | --- | --- | --- | --- |
| ES_TEST_V0_REGALO | 120248693573920534 | 120248693578730534 | 1454090969986926 | Lampara Jesus Ad 2 (1646240216526871) | Gift reaction, Navidad |
| ES_TEST_V0_PRESENCIA | 120248693582120534 | 120248693591500534 | 28533121813025905 | Lampara Jesus Ad 2 | Nightly peace, Salmo 73:23 |
| ES_TEST_V0_PACK | 120248693582530534 | 120248693591800534 | 1158957396484319 | Lampara Jesus Ad 2 | Paga 2 y recibe 3 |
| ES_TEST_XMAS1_NAVIDAD | 120248693582960534 | 120248693592520534 | 3593196507508660 | Christmas Ad 1 (872210701982568) | Regala luz |
| ES_TEST_V5_ASMR_DEMO | 120248693583620534 | 120248693592880534 | 2341643116593324 | ASMR Velle (995592663178471) | Product demo |

"Lampara Jesus Ad 2" is the customer-reaction compilation behind the best past results: 33 sales at 17,29 € (Feb 2026), 12 sales at 8,36 € ("Regalos y Familia", Testeo 3). All links go to `velle.es/products/cuadro-jesus` with `utm_campaign=nav26-test` and a per-ad `utm_content`.

## 2026-10-26 — Audiences and retargeting added, still PAUSED

Custom Audience terms accepted. Instagram account `17841465204808383` renamed to @velle_espana (same ID, so the creatives need no change).

| Audience | ID | Rule |
| --- | --- | --- |
| VELLE_WEB_30D | 120248693955180534 | All velle.es visitors, 30 days |
| VELLE_CHECKOUT_14D | 120248693955320534 | InitiateCheckout, 14 days |
| VELLE_COMPRADORES_30D | 120248693955380534 | Purchase, 30 days, excluded from every ad set |

Campaign `ES_RETARGETING_NAV26` — `120248693958950534`. Ad set `ES_RT_C_WARM` `120248693960030534` (5 €/day, web 30d + checkout 14d, Advantage+ audience off so it reaches only those people), ad `ES_RT_V0_PACK` `120248693961900534` reusing creative 1158957396484319.

XMAS1 cover swapped to `hero.png` (no Gemini mark, pushed in 85ab844): new creative `2901748686864935`, new ad `ES_TEST_XMAS1_NAVIDAD_v2` `120248694153170534` (PAUSED) in the same ad set. The old ad `120248693592520534` is archived.

## 2026-10-26 — End of day status

- **Nothing is running.** Account spend is 0 € with 0 impressions over the last 7 days. Both Navidad campaigns and all their ad sets and ads are PAUSED. The old Testeo 3 "Ad 1" (`120231450140990534`) is under a paused campaign and has spent 0 €.
- **Start date:** ad sets are scheduled for 2 Nov 2026 00:00 Madrid, but they only deliver once activated. Move the date if the new creatives arrive later.
- **"Publicidad" on the Instagram post:** the only static image on @velle_espana is the 9 Nov 2025 post (https://www.instagram.com/p/DQ2go7gjfnR/). No ad delivering in any account the connector can read. Not checked: ad account `1257382236095065` ("Toolbox Joe 2", not readable by the connector) and boosts made in the Instagram app. The user is checking the post's Promoción status and Instagram's ad tools.
- **Website:** `hero.png` live on velle.es (commit 85ab844).
- **Repo:** marketing docs and `scripts/meta/report.mjs` committed.

## 2026-11-12 (night) — Navidad test rebuilt, everything PAUSED, waiting for the user's OK

Structure from Felipe Vergara's skills (excel-de-estrategia: Presentación + Evaluación, exclusions; generador-de-nombres: `Anunciante / Ciclo / …` naming). Our per-concept ABO test is kept inside Presentación. Copy is from the creative plan; every ad links to `velle.es/products/cuadro-jesus` with `utm_source=meta&utm_medium=paid_social`, `utm_campaign=nav26-test` (prospecting) or `nav26-rt` (retargeting), and `utm_content` = the ad code. CTA "Comprar" (SHOP_NOW). DSA beneficiary "Velle", payor "Javier Arancibia Digital Services" on the new ad sets.

**Presentación** — campaign `120248693572350534` renamed `Velle / Presentación / Ventas / ABO / Navidad 2026`. 5 ad sets × 5 €/day = 25 €/day. Spain, age 25+ (25–65 suggested), Advantage+ audience and placements, Purchase optimisation. Excludes VELLE_COMPRADORES_180D, VELLE_WEB_90D, VELLE_FB_ENG_90D.

| Ad set | ID | Ads (ID) |
| --- | --- | --- |
| … / Control (was ES_TEST_V0_REGALO) | 120248693573920534 | V0 `120248693578730534` (original Oct creative) |
| … / Abuelos | 120248968796700534 | 1A `120248968805350534`, 1B `120248968811100534`, 2A `120248968811720534`, 2B `120248968812580534` |
| … / Montaje | 120248968797430534 | 3A `120248968813930534`, 3B `120248968814270534`, 3C `120248968814900534` |
| … / Reseñas | 120248968798360534 | 5A `120248968815170534`, 5B `120248968815870534` |
| … / Niño | 120248968799410534 | 6A `120248968817200534`, 6B `120248968817810534`, 6C `120248968818210534` |

New ad sets are scheduled to start 13 Nov 07:00 Madrid. Control's start date (2 Nov) is in the past and can't be edited, so it starts as soon as it's switched on.

**Evaluación** — campaign `120248693958950534` renamed `Velle / Evaluación / Ventas / ABO / Navidad 2026`. Ad set `120248693960030534` renamed `Velle / Evaluación / Retargeting 30d`, 5 €/day: VELLE_WEB_30D + VELLE_CHECKOUT_14D + VELLE_FB_ENG_30D, excludes VELLE_COMPRADORES_30D. Ads: V6A `120248968818950534`, I1 `120248968820560534`, I5 `120248968820800534`, I6 `120248968821070534` (images use the 4:5 version; the connector can't do per-placement images together with UTMs yet).

**Archived:** ad sets V0_PRESENCIA, V0_PACK, XMAS1_NAVIDAD (with XMAS1_v2), V5_ASMR_DEMO and the ad ES_RT_V0_PACK.

**New audiences:** VELLE_WEB_90D `120248968774730534`, VELLE_COMPRADORES_180D `120248968775310534`, VELLE_FB_ENG_90D `120248968774640534`, VELLE_FB_ENG_30D `120248968776520534`. Instagram engager audiences failed (the connector has no audience permission on the IG account); create them in Ads Manager if wanted.

**Media:** 13 videos and 6 images uploaded to the ad account (titles start with "NAV26"). The connector's direct upload isn't enabled yet, so files were hosted briefly in Supabase storage `uploads/tmp-ads/` and pulled by URL; the large files are deleted. The 13 cover frames (`thumb-*.jpg`) are still there; delete them once the ads are approved.

**Total when live:** 30 €/day (25 prospecting + 5 retargeting).

## 2026-11-13 — LIVE: both campaigns activated (user's OK: "go all in with the campaign setup and activation")

**Retargeting images rebuilt** from the user's new sources (`Imagenes Retargeting/src/build.mjs`; previous versions in `old/`), 4:5 + 9:16 each. Uploaded via temporary Supabase hosting (user approved; files deleted right after). The connector's direct upload and `url_tags` are still "rolling out", so UTMs are in the link itself (`?utm_source=meta&utm_medium=paid_social&utm_campaign=nav26-rt&utm_content=<code>`). Each creative uses placement customization: the 4:5 image everywhere and the 9:16 image in FB/IG Stories + Reels and Messenger Stories.

| Ad (Evaluación / Retargeting 30d) | Ad ID | Creative |
| --- | --- | --- |
| I1 v2 Paga 2 recibe 3 | 120248977561150534 | 1119823277433608 |
| I5A Valeria (Abuela) | 120248977562340534 | 1644590477161020 |
| I5B Fernanda (Abuelo) | 120248977562950534 | 1161465509682834 |
| I5C Carolina (Niño) | 120248977563390534 | 1584058870195709 |
| I5D Teresa M., Zamora (Hermana) | 120248977563980534 | 2292719351517466 |
| I6 v2 Apagado/Encendido | 120248977564160534 | 2113904745927358 |

Copy unchanged from the old ads (I5x share "Lo que dicen nuestros clientes…"). Old I1/I5/I6 ads archived.

**Activated (13 Nov, afternoon):** both campaigns, all 6 ad sets, all 20 ads. Read back: campaigns and the 14 video ads ACTIVE; the 6 new image ads PENDING_REVIEW. Spend: 30 €/day (25 prospecting + 5 retargeting).

## 2026-11-16 — First read (day 3), 3 Q's: 🔴

Full report: [analisis-3qs-2026-11-16.html](analisis-3qs-2026-11-16.html). 13–16 Nov: Presentación 88,92 € spent, 139 outbound clicks (CTR 1,59 %), 1 purchase credited by Meta (5A, 44,90 €) → ROAS 0,50 vs objective 2,6. Evaluación 0 € (all 6 ads approved; audience too small: VELLE_WEB_30D = 20 people because the pixel only loads after cookie consent).
- Order database: every paid order since launch is from 13 Nov. **VEL-20261113-4DY3 is the only real sale** (confirmed by the user 16 Nov; credited to 5A Reseñas); VEL-20261113-FUYM was a test. **0 checkouts started 14–16 Nov**.
- Same day: cookie banner slimmed to a bottom bar and a phone-only sticky buy bar added to the product page (8e77d81).

## 2026-11-16 (midday) — Retargeting audiences widened, V0 text fixed (user's OK)

- **Retargeting 30d** `120248693960030534`: now VELLE_WEB_30D + VELLE_CHECKOUT_14D + VELLE_FB_ENG_30D + **VELLE_WEB_90D** + **VELLE_FB_ENG_90D**; still custom audiences only (Advantage+ audience off), Spain 18–65, excludes VELLE_COMPRADORES_30D. Applied live. Right after the edit its delivery read "no_active_ad" and all 7 ads were re-processing (IN_PROCESS); check tomorrow that it spends.
- Instagram engagers audience still fails (no audience permission on IG `17841465204808383` through the connector): the user creates it in Ads Manager and adds it to this ad set.
- Video-viewer audiences can't be created through the connector.
- **Control:** new creative `28948204528193706` (same video, thumbnail, headline; text says "tiene marco de madera" instead of "está pintado a mano"; `utm_content=v0-regalo-v2`), new ad **V0 v2** `120249014145680534` ACTIVE (in review). Old V0 `120248693578730534` PAUSED.
- **COD:** user decided to add a "pay on delivery" button with a form (no automation; orders are entered by hand on the warehouse page). Build it on **18 Nov**, ready for the day-7 decision on 20 Nov. Pixel agrees (InitiateCheckout 8 / Purchase 4 on 13 Nov only).
- Product page on mobile: the cookie banner covers about a third of the screen until answered. Rest of the page is fine.
- Control ad V0 text still says "pintado a mano".
- Nothing paused (under 7 days, no ad set near 36 €). Proposed, awaiting the user (since done: banner, WEB_90D, V0 text): slimmer cookie banner, warm audiences for retargeting (video viewers 50 %, IG engagers, WEB_90D), fix V0 text, no budget increase on 20 Nov until checkouts appear, day-7 COD decision.

## 2026-11-17 — Day 4 read (after the 16 Nov page update)

- Presentación by day (spend / outbound clicks / Meta purchases): 13 Nov 22,13 € / 35 / 1 · 14 Nov 29,94 € / 43 / 0 · 15 Nov 28,38 € / 51 / 0 · 16 Nov 28,71 € / 40 / 0 · 17 Nov (to midday) 9,62 € / 9 / 0. Total 118,78 €, 178 clicks, 1 sale.
- Evaluación (retargeting) spent 0,40 € on 16 Nov and 0 € on 17 Nov: still not delivering after the audience change.
- Vercel Analytics 13–17 Nov: 148 visitors, 159 page views, all on /products/cuadro-jesus, 1 /checkout/success. 148 visitors vs 178 outbound clicks is normal (ad blockers, people who close before the page loads). The 94 % bounce rate means little here: Stripe checkout is on another domain, so even buyers count as bounces.
- Orders database: checkout started twice since the update, both unpaid (pending_payment): VEL-20261116-WHP9 (16 Nov 13:35 Madrid, maybe the user testing) and VEL-20261117-9QVU (17 Nov 01:08 Madrid). Before the update: 0 checkouts 14–16 Nov.

## 2026-11-17 (afternoon) — Cash on delivery live (user's OK)

- Moved up from 18 Nov. "Pagar al recibir • price" is now the main button (also on the phone sticky bar and the pack-of-3 banner); "Pagar ahora con tarjeta o Bizum" is the secondary button. No COD surcharge: the price is already about 5 € above the old all-in 39,99 €.
- Form → order saved as `cod_pending` (migration 0006), customer email with the approved wording, operator email with a one-tap WhatsApp link to the customer. Thank-you page has "Confirmar ahora por WhatsApp" to Velle's number (`NEXT_PUBLIC_WHATSAPP_NUMBER`, NL number, set in Vercel).
- Meta: opening the form fires InitiateCheckout; placing a COD order fires Purchase. Meta's purchase count now includes orders that may be refused at the door (old campaigns: 10–15 %).
- Live test by the user (VEL-20261117-IUA4, 79,90 €, 10:50 Madrid): emails, WhatsApp links and number all worked; order deleted. It fired one Purchase in Meta on 17 Nov, so subtract it from Meta's count for that day.
- Read from 18 Nov: COD orders per day vs card checkouts; day-7 decision on 20 Nov becomes "does COD sell".

## 2026-11-18 (morning) — Day 5 read + cookie banner check

**First COD order:** VEL-20261118-OQS0, 18 Nov 07:53 Madrid, Córdoba, 1 frame, 44,90 €, `cod_pending` (to be confirmed by WhatsApp). No card checkout since COD went live (17 Nov ~10:45). The pixel logged it: Meta's pixel day 17 Nov (09:00 17 Nov → 09:00 18 Nov Madrid) has 2 Purchase (the user's test + this order) and 6 InitiateCheckout (some are the user's tests). Meta hadn't credited it to an ad by midday; the only checkout started 18 Nov is on **V0 v2**, so probably that one.

- Presentación by day (spend / outbound clicks / CPM / landing page views): 13 Nov 22,13 € / 35 / 9,83 / 13 · 14 Nov 29,94 € / 43 / 9,12 / 10 · 15 Nov 28,38 € / 51 / 10,97 / 12 · 16 Nov 28,72 € / 40 / 12,70 / 6 · 17 Nov 30,88 € / 37 / 16,36 / **1** · 18 Nov (to ~11:30) 8,92 € / 15 / 14,79 / **1**. Total 148,97 €, 221 clicks, **2 real sales (≈74 € per sale, ROAS ≈0,6)**.
- By ad: 3A 26,59 € / 42 clicks / 0 checkouts (closest to the 36 € pause line) · 5A 25,42 € / 1 sale · V0 + V0 v2 32,81 € / 1 checkout · 6B 22,24 € / 0 · 1A 14,79 € / 0 · 1B 11,58 € / 0 · other 8 ads under 7 € each. No ad at 36 € without a sale, so nothing paused.
- Evaluación (retargeting): 1,11 € and 9 impressions in total. Still not delivering.
- CPM up from ~9 € to ~16 €; CTR 1,3–2,5 % (past campaigns 2,2–3,7 %).

**Cookie banner check** (live test on velle.es at 390 px wide, with a fake `fbclid`; it sent one test PageView with `utm_content=claudetest`):
- The banner works: a 98 px bottom bar, with the sticky buy bar sitting above it. Nothing loads from Meta before consent. On "Aceptar" the pixel loads and sends PageView with `fbc` (the ad click ID) and sets `_fbc`/`_fbp`, so ad visits can be matched.
- The landing page view drop doesn't come from a broken pixel. Pixel PageViews held at 20–40/day (22 / 40 / 35 / 25 on 14–17 Nov) while landing page views fell 10 → 1. We can't measure the accept rate: banner choices aren't recorded anywhere. Possible causes: fewer ad visitors accept the slimmer bar, while the PageView total is held up by our own test visits (COD tests on 17 Nov); or just noise at these small numbers.
- **Bug found:** `ViewContent` fires once when the product page mounts (`CuadroJesusProductClient.tsx` ~l.277). For a first-time visitor the pixel isn't loaded yet, so `trackMetaPixelEvent` drops it and doesn't send it again after "Aceptar". Every new visitor's ViewContent has been lost since the consent gate (12 Nov). Meta only sees ViewContent from returning visitors who accepted earlier. Fix proposed: hold events in memory until the visitor chooses, send them on "Aceptar", drop them on "Rechazar".
- Proposed: count banner choices (accept / reject / no answer) without cookies or personal data, so the accept rate can be measured.
- Vercel Analytics (user, 18 Nov): visitors from Spain 15 Nov 40 · 16 Nov 33 · 17 Nov 33. That's close to the pixel's PageViews (40 / 35 / 25), which points to a fairly high accept rate. The counter below will give the real number.

**Both fixes built (user's OK, 18 Nov):**
- `lib/metaPixel.ts`: events fired before the pixel loads wait in memory (up to 20; nothing is stored or sent). `MetaPixel` sends them right after its PageView on "Aceptar" and drops them on "Rechazar". New visitors' ViewContent now reaches Meta, and so does a Purchase fired before the pixel loads.
- Banner counter: `components/CookieBanner.tsx` → `POST /api/consent-event` → table `consent_events` (migration **0007**). One row per `shown` / `granted` / `denied`, plus `from_ad` (the landing URL had `fbclid`). Only the banner that opens by itself is counted, not a reopen from the footer. No cookie, IP, user agent or URL is stored. A sentence explaining it was added to /cookies.
- Tested on a local production build with Meta's requests blocked. Accept → PageView + ViewContent, both with `fbc`. Reject → nothing sent to Meta, pixel never loads. One count per action. An earlier test on the dev server let a few localhost events through to the pixel (URL `localhost:3123`, `fbclid=IwLOCALtest`).
- **Live 18 Nov ~13:40 Madrid (868a902)**, migration 0007 confirmed. Live check (Meta blocked): PageView + ViewContent with `fbc`, both counter calls 204. Claude's 2 test rows deleted (ids 3–4); counting starts with ids 1–2 (real visitors).
- **Product page opens on 1 cuadro (44,90 €)** instead of the 2-pack (79,90 €), and the "Más popular" badge is gone (user's OK; fb3b2dd, live 18 Nov ~13:55 Madrid). Why: the phone sticky bar showed 79,90 € on landing, the ads promise "Paga 2 y recibe 3", and all 3 real paid orders so far were 1 cuadro. Compare checkouts started and average order value before/after.
- Accept rate per day: `shown` = banners shown, `granted / shown` = accept rate, `shown − granted − denied` = ignored. Split by `from_ad`.

## 2026-11-18 (afternoon) — Why retargeting doesn't deliver; gallery slides drafted

**Retargeting `120248693960030534`:** ACTIVE, no delivery warning, all 7 ads ACTIVE, 5 €/day, Purchase optimisation, custom audiences only (Advantage+ audience off). It has spent 1,11 € in 6 days. Audience sizes as Meta reports them: VELLE_WEB_30D, VELLE_WEB_90D and VELLE_CHECKOUT_14D show 20 each (Meta's floor for very small); VELLE_FB_ENG_30D and _90D show 1.000 (Meta's floor for "under 1.000"). So under ~1.000 people in total, mostly Facebook Page engagers. Optimising for Purchase on that few people, Meta finds almost no one it expects to buy and barely enters the auction.
- It's worse than it looks: **Presentación excludes VELLE_WEB_90D and VELLE_FB_ENG_90D**, so warm people are kept out of the prospecting ads and retargeting can't reach them either. Nobody is showing ads to them.
- **Done (user's OK, 18 Nov ~15:00 Madrid):** the 5 Presentación ad sets now exclude only VELLE_COMPRADORES_180D (WEB_90D and FB_ENG_90D removed; Advantage+ audience still on, Spain 25+, nothing else changed). Read back live; status IN_PROCESS right after the edit (normal re-processing; check tomorrow it's ACTIVE and spending). **Retargeting ad set `120248693960030534` PAUSED.** Total spend now ~25 €/day (prospecting only).
- Original proposal: (A) remove the WEB_90D and FB_ENG_90D exclusions from the 5 Presentación ad sets (keep buyers excluded) and pause the retargeting ad set until its audiences grow; (B) later, around Black Friday: bring it back with video viewers 50 % + IG engagers (created by the user in Ads Manager) and optimise for landing page views, not Purchase. No budget change either way; retargeting barely spends now.

**Gallery slides (step 3):** `build-gallery.mjs` (next to `build.mjs` in `Imagenes Retargeting/src/`) → `Campaña Noviembre 2026/Galeria Web/`: G-resenas (+500 familias, Fernanda + Carolina quotes word for word), G-tranquilidad (Paga al recibir · Envío gratis 24–72 h · ¿Llega dañado? Te enviamos otro · 14 días para devolverlo, matching the product page and /condiciones), G-packs (1 / 2 / 3 cuadros, 44,90 / 79,90 / 89,80 €, using the real frame photo three times). 1080×1080, drafts for the user to approve; not on the site yet.
- ⚠️ **"3 units.png" is AI-generated and doesn't show the real product**: a cross design instead of Jesus and the child, with garbled text ("Salino 72:23" on one frame). It's the photo in the live retargeting ad **I1 v2 Paga 2 recibe 3** (`120248977561150534`). The ad barely delivers, but it should be rebuilt with the real frame before retargeting is used again.

## 2026-11-18 (evening) — Failed payment, account paused for ~35 min, back to normal

**What happened (Madrid time, from the activity log):** a Meta charge failed because the bank account was too low. At 18:48 Meta set the account to "Payment Needed", which stops all delivery, and emailed the user. Between 19:03 and 19:24 Meta collected the unpaid balance in 5 charges, all successful: 7,00 € + 13,12 € + 22,95 € + 34,38 € + 34,38 € = **111,83 €**. This is past spend being collected, not new spend. At 19:24 the account went back to **Active**.

**Checked right after:** account ACTIVE with a payment method. The 5 Presentación ad sets are ACTIVE and delivering at 5 €/day each; account spend today 21,13 €, so close to the 25 €/day pace despite the pause. Retargeting is still PAUSED (on purpose, see the afternoon entry). No delivery errors on the Navidad campaigns. The only error is on the old Testeo 3 ad (`120231450140990534`, "Tracking Pixel Required"), which sits in a paused campaign and costs nothing. Nothing was changed in Meta.

**Later that evening:** Billing & payments showed 0,58 € pending (spend since the 19:24 charges); the user paid it by hand, so nothing is owed. The account already has 2 cards on file, yet the ads still paused, so the backup card doesn't guarantee Meta retries on it before pausing.

**Going forward:** keep enough money in the bank account for Meta's automatic charges. At ~25 €/day Meta bills every few days, and each failed charge pauses the account again. A one-off failed charge that's paid within the hour carries little risk. Repeated failures, or a balance left unpaid for days, can get the account restricted.

## 2026-11-19 — Day 7 read: second COD order, most ad visitors never answer the cookie banner

**Orders since 16 Nov (DB):** VEL-20261118-OQS0 (18 Nov 07:53, Córdoba, 44,90 €, `cod_pending`) and **VEL-20261119-WTIX (19 Nov 12:09, Alicante, 1 cuadro, 44,90 €, `cod_pending`)**. Meta credits today's order to **3A Montaje**; the Córdoba order is still not credited to any ad. No card checkout since COD went live. Real sales since launch: **3** (13 Nov card + 2 COD, both COD still to be confirmed by WhatsApp). All 3 are 1 cuadro.

**Spend 13–19 Nov (to ~midday):** Presentación 175,49 € + retargeting 1,19 € = **176,68 €** for 3 sales (≈59 € per sale, revenue 134,70 €, ROAS ≈0,76; break-even is 34 €). 18 Nov: 21,49 € (payment pause). All 5 ad sets ACTIVE and delivering after yesterday's exclusion edit.

| Ad | Spend | Out. clicks | CTR | LPV | Checkouts | Purchases |
| --- | --- | --- | --- | --- | --- | --- |
| 3A Montaje | 32,71 € | 49 | 2,55 % | 9 | 1 | 1 (today) |
| 5A Reseñas | 28,02 € | 42 | 2,04 % | 12 | 1 | 1 (13 Nov) |
| 6B Niño | 26,82 € | 57 | 1,97 % | 11 | 0 | 0 |
| V0 (paused) + V0 v2 | 36,39 € | 48 | ~1,5 % | 5 | 1 | 0 |
| 1B Abuela | 16,22 € | 18 | 1,34 % | 5 | 0 | 0 |
| 1A Abuela | 15,81 € | 23 | 1,75 % | 5 | 0 | 0 |
| 6C, 5B, 3C, 3B, 2B, 2A, 6A | under 7 € each | | | | | |

No ad at 36 € without a sale, so nothing paused. V0 + V0 v2 together are at 36,39 € with 1 checkout and no sale, but they're two ads (V0 v2 alone is 13,84 €).

**Cookie banner counter (first full day of data, 18 Nov 13:40 → 19 Nov midday, Madrid):**
- From ads (`fbclid`): 30 shown, **6 granted, 0 denied, 24 ignored → ~20 % accept**. Today 21 shown vs 21 outbound clicks in Meta, so `shown` ≈ one per ad visitor.
- Not from ads: 24 shown, 0 answers. Probably crawlers, link previews and Meta's ad review bot, not people.
- So **Meta's pixel sees about 1 in 5 ad visitors**. The rest never answer the bottom bar; they just scroll past it. This fits the landing-page-view drop from 10–13/day (13–15 Nov, the bigger banner) to 1–6/day after the slim bar went live on 16 Nov, and the Córdoba COD order that Meta never saw. Meta optimises for Purchase on that fifth, so it learns from almost nothing.
- Caveat: 30 ad visitors is a small sample.

**Cookie banner is now a dialog that must be answered (user's OK, 19 Nov):** `components/CookieBanner.tsx`. A centred box over a dimmed page; the page can't be scrolled or tapped until the visitor picks Rechazar or Aceptar (same size and colour) or uses Configurar → Guardar. There's no close button and Escape does nothing, because ignoring it isn't an answer. On /cookies, /privacidad, /aviso-legal and /condiciones the box sits at the bottom without dimming, so those pages can be read first ("Más info" goes there). The sticky buy bar no longer uses `--cookie-bar-h`. Tested on a local production build at 390 px with Meta and the counter blocked: Aceptar → pixel loads + `granted`; Rechazar → nothing to Meta + `denied`; Configurar with the box unticked → `denied`; scrolling comes back after each choice.
**Budget decision (user, 19 Nov):** stays at 25 €/day (5 ad sets × 5 €). The Black Friday step to 65 €/day planned for 20 Nov is **on hold**. Why: 59 € per real sale over the week vs 34 € break-even. Since COD went live it's ~27 € per sale (2 sales, ~55 €), too few to act on. Raise only after a few more days of COD sales at ~25–30 € each, +20 % per step, with the user's OK.
- How the banner affects the numbers: Meta reports ~88 € per sale (2 credited) vs ~59 € real (3 in the DB). Per-ad "0 sales" can't be trusted while only ~1 in 5 ad visitors is visible. Judge ads by the order DB first, Meta second.

- **Read tomorrow (20 Nov):** accept rate from ads (`granted / shown` with `from_ad`), compared with ~20 % before. Also landing page views per day in Meta (1–6/day before), and whether product-page visits to checkout drop because of the dialog.

## 2026-11-19 (evening) — Ceuta and Melilla excluded, new product gallery live

**Shipping area (user, 19 Nov):** the warehouse ships to the Peninsula, Baleares and, for now, Canarias, but **not Ceuta or Melilla**.
- **Meta (user's OK):** the 5 Presentación ad sets now exclude postcodes ES:51001–51005 (Ceuta) and ES:52001–52006 (Melilla) via `excluded_geo_locations.zips`. Draft mode was on: staged, checked that the draft held only these 5 edits, published, read back live. All 5 ACTIVE at 5 €/day, VELLE_COMPRADORES_180D still excluded, Advantage+ audience on; status IN_PROCESS right after (normal re-processing). Retargeting (paused) not touched.
- **Site:** the COD form refuses 51xxx/52xxx ("Lo sentimos, de momento no enviamos a Ceuta ni Melilla."), checked in the browser and by the server (`lib/validation.ts`). "Toda España" replaced by "Península, Baleares y Canarias" in the FAQ (now "¿A dónde enviáis?"), the shipping accordion, the COD form, /condiciones section 5 and /devoluciones. Home and site descriptions now just say "Envío gratis". Not covered: Stripe card checkout only limits by country, so a card order to Ceuta/Melilla is still possible. Refund it by hand if one comes in.

**New product gallery** (`GALLERY` in `components/CuadroJesusProductClient.tsx`, files in `public/products/jesus-frame/gallery/`), order agreed with the user:
1. `encendido-real.mp4`: the user's real off → on footage (7 s, 720×720, no audio, 396 KB), lit-frame poster
2. `reacciones.mp4`: customer reactions with quotes (Carolina, Valeria, Fernanda, Clara, Teresa; 6 s, 423 KB)
3. `apagada-encendida.webp` (user's 8.png) · 4. `features.webp` (unchanged) · 5. `familias.webp` (7.png, quote from **María R., Madrid**: real customer, confirmed 19 Nov) · 6. `regalo.webp` (3.png) · 7. `tranquilidad.webp` (G-tranquilidad) · 8. `packs.webp` (G-packs, 89,80 €) · 9. `mesita.webp` (1.png)
- Removed from the slider: hero.png, abuela, niño, joven, madre-hija, pareja, salmo and both "Psalm 73:23" videos. The "Cómo funciona" block and the home page also showed `encendido.mp4` (Psalm); both now use `encendido-real.mp4`. No page references the Psalm videos any more (the files are still in `public/`).
- Not used: 4.png (same as 8, divider line cuts the headline) and **6.png** (AI image: "Siempre estaré coniigo", "Salmo 72 23", and 89,90 € instead of 89,80 €).
- 1.png and 3.png show a dark-brown frame while the real one is light oak; the user chose to keep them.
- Tested on a local production build at 390 px: the video autoplays, the 9 thumbnails are in order, nothing missing.
- **Compare from 20 Nov:** checkouts started per ad click before/after. The gallery, the cookie dialog and the 1-cuadro default all changed within 2 days, so read them together.

## 2026-11-20 — Day 8 read: the cookie dialog works, no new sale since 19 Nov midday

**Cookie banner, ad visitors only (`from_ad`):**

| Period (Madrid) | Shown | Aceptar | Rechazar | No answer | Accept rate |
| --- | --- | --- | --- | --- | --- |
| Bottom bar, 18 Nov 13:40 → 19 Nov 13:24 | 32 | 6 | 0 | 26 | 19 % |
| Dialog, 19 Nov 13:24 → 20 Nov 11:15 | 21 | 11 | 5 | 5 | **52 %** |

The first "Rechazar" arrives at 19 Nov 18:48, so the dialog probably went live then, not at commit time. The split doesn't change much either way. Meta now sees about half of ad visitors, up from 1 in 5. "No answer" now means the visitor left without choosing (5 of 21, 24 %). Before, it meant they scrolled past the bar. Visits not from ads are still all "shown" with no answer (crawlers).

**Meta (Presentación by day, spend / outbound clicks / landing page views):** 17 Nov 30,90 € / 37 / 1 · 18 Nov 20,70 € / 27 / 5 · 19 Nov 26,74 € / 35 / 9 · 20 Nov (to midday) 9,81 € / 8 / 4. Landing page views per click are back to the 13–15 Nov level (25–50 %). CPM 14–18 € (was 9–11 € in the first days; probably Black Friday competition).

**Orders (DB):** none since VEL-20261119-WTIX (19 Nov 12:09, before the dialog). Meta logged 1 InitiateCheckout today with no order in the DB: someone opened the COD form and didn't submit it. No card checkout started either. Both COD orders (Córdoba, Alicante) are still `cod_pending` in the DB, but the user says both customers confirmed by WhatsApp (20 Nov): one has already received it and the other is on its way. So all 3 sales are real.

**Totals 13 Nov → 20 Nov midday:** 197,32 € Presentación + 1,19 € retargeting = **198,51 € for 3 real sales (≈66 € per sale, ROAS ≈0,68)**. Since COD went live (17 Nov ~10:45): ≈75 € for 2 sales (≈38 € each, just above the 34 € break-even).

**By ad (13–20 Nov):** 3A 35,22 € / 49 clicks / 1 sale · **6B 30,55 € / 65 clicks / 0 checkouts** (best CTR and most landing page views, no sale; hits the 36 € pause line in about a day) · 5A 29,65 € / 1 sale · V0 22,55 € (paused) + V0 v2 19,46 € / 1 checkout · 1B 20,57 € / 1 checkout · 1A 16,10 € · 5B 8,68 € · 6C 6,60 € · 3C, 3B, 2B, 2A, 6A under 4 € each (Meta barely delivers them). Nothing paused; no ad at 36 € without a sale.

**Did the dialog put people off?** We can't tell yet. About 28 ad visits since it went live and no order, but the week's rate is ~1 sale per 100 outbound clicks, so 0 in 28 is normal. Read again after ~100 clicks on the new page (about 3 days at 25 €/day).

## 2026-11-20 (afternoon) — Pack upgrade in the pay-on-delivery form (user's OK)

Why: all 3 real orders were 1 cuadro (about 34 € kept per sale vs about 71 € on the 3-pack), and every buyer goes straight from 1 cuadro to the form.
- **Form (`components/CodOrderForm.tsx`):** opened with 1 cuadro, a box offers "🎁 Llévate 3 por 89,80 €: 2 cuadros más por solo 44,90 € (29,93 € cada uno). Perfecto para regalar en Navidad." [Sí, quiero 3]. Opened with 2 cuadros, the same box says "1 cuadro más por solo 9,90 €". Opened with 3, no box. One tap switches the order and keeps what's been typed; "Volver a 1 cuadro" undoes it. "Prefiero pagar ahora con tarjeta o Bizum" pays for whichever pack is chosen.
- **Pack list:** price per frame under the 2- and 3-pack prices (39,95 € / 29,93 € per cuadro); 3-pack subtitle now "Paga 2 y recibe 3 · Uno para ti y dos para regalar".
- **Measuring:** orders where the buyer took the offer have the note "Contrareembolso: confirmar por WhatsApp · Pack elegido en el formulario". The upgrade rate is those orders divided by all COD orders opened with 1 or 2 cuadros.
- Tested on a local production build at 390 px with Meta, the banner counter, `/api/cod` and `/api/checkout` intercepted (no test orders in the DB).
- **Watch:** COD forms sent per InitiateCheckout before/after (if fewer people send the form, the offer may feel pushy), and refusals at the door on 89,80 € orders.

## 2026-11-23 — Monday decision read (end of the freeze)

No weekend reads were logged (21–22 Nov); this covers 20 Nov → 23 Nov ~09:00 Madrid. Nothing changed in Meta or on the site.

**Orders (DB):** one new, **VEL-20261121-XUUR (21 Nov 13:12, Menorca, 1 cuadro, 44,90 €, COD, `cod_pending`)**. No pack upgrade (the note has no "Pack elegido en el formulario"), no card checkout. Meta doesn't credit it to any ad. Real sales since launch: **4**, all 1 cuadro. Since the dialog went live (19 Nov ~18:45): **1**.

**Meta, Presentación by day (spend / outbound clicks / landing page views / checkouts):** 20 Nov 25,04 € / 34 / 19 / 1 · 21 Nov 14,02 € / 23 / 5 / 1 · 22 Nov 36,33 € / 56 / 21 / 1 · 23 Nov (early) 3,93 € / 3 / 2 / 0. CPM 12–15 €. 20–23 Nov: **79,32 €, 116 clicks, 47 landing page views, 3 checkouts, 1 real sale**. The 3 checkouts are about 3 COD forms opened; 1 was sent (Menorca, 21 Nov).

**Cookie dialog, ad visitors, 20–23 Nov:** 90 shown, 47 accepted (52 %), 15 rejected (17 %), 28 left without answering (31 %). Accept rate holds at 52 %.

**Totals 13 → 23 Nov:** Presentación 266,83 € + retargeting 1,19 € = **268,02 € for 4 real sales (≈67 € per sale, revenue 179,60 €, ROAS ≈0,67)**. Since COD went live (17 Nov): ≈145 € for 3 sales (≈48 € each). Break-even is 34 €.

**By ad (13–23 Nov, spend / clicks / LPV / checkouts / Meta purchases):** 3A 47,10 € / 60 / 13 / 2 / 1 · **6B 44,24 € / 95 / 30 / 0 / 0** (past the 36 € pause line; best CTR and cheapest CPM, 10 €, but no checkout in 95 clicks) · 5A 35,76 € / 51 / 15 / 2 / 1 · V0 v2 35,11 € / 54 / 18 / 1 / 0 · 1B 33,65 € / 41 / 14 / 1 / 0 · V0 (paused) 22,55 € · 1A 16,63 € · 5B 16,28 € · 6C, 3C, 3B, 2B, 2A, 6A under 7 € each.

**Against the rule agreed on 20 Nov:** ≈80 € per sale since the dialog (1 sale), ≈48 € since COD went live, so it's in the "over 45 €" case: **don't raise the budget; the problem is the page or the offer, not the ads.** Clicks are cheap enough (≈0,68 € each, CTR ~2 %) but only ~1 in 100 ad clicks buys, and ~3 in 100 open the COD form. The old store sold the same frame at ≈19 € per sale (Oct 2025–Jun 2026, CPM 7–9 €).

## 2026-11-23 (later) — Page fixes from the audit; Meta is now hands-off for Claude

**New rule (user, 23 Nov):** Claude makes no changes to Meta campaigns through the MCP. The user makes every change by hand in Ads Manager; Claude gives step-by-step instructions. Read-only reports are still fine.

**Built (user's OK), not deployed yet:**
1. COD form: email optional ("Email (opcional)"). Server accepts empty; with no email the confirmation email is skipped and the order is confirmed by WhatsApp only (`lib/validation.ts`, `app/api/cod/route.ts`, `lib/db.ts`).
2. COD form: the 3-pack offer moved from the top to just above "Hacer pedido", and its button is now outlined so the order button stays the strongest (`components/CodOrderForm.tsx`).
3. Product page: "¿Tienes dudas? Escríbenos por WhatsApp" button under the trust lines, plus a WhatsApp link in the FAQ. Uses `NEXT_PUBLIC_WHATSAPP_NUMBER`; hidden if it's not set.
4. Cookie dialog: Aceptar now on the left, Rechazar on the right (same style; user asked for a filled Aceptar and transparent Rechazar, not done: unequal prominence is non-compliant for AEPD and the Dutch AP). On shop pages it opens after the first scroll (>150 px) or 6 s, whichever comes first, so the product is the first thing seen. "shown" is still counted on arrival, so accept rates compare with before. Legal pages show it at once as before.
- Tested on a local production build at 390 px, with /api/cod, the cookie counter and Meta intercepted: no dialog at 1,5 s or 4,5 s; dialog after a scroll and at 7 s; scroll locks once it's open; form sends with no email; schema accepts "" and missing email and rejects a bad one.
- **Compare from the deploy date:** ad visitors who leave without answering the cookie box (31 % before); COD forms sent per form opened (≈1 in 3 before); share of orders with no email; pack take-up when the offer sits above the button.
- Deployed 23 Nov (e9f62db), checked live at 390 px.

**Form counter (user's OK, 23 Nov):** `components/CodOrderForm.tsx` → `POST /api/form-event` → table `form_events` (migration **0008**, run by hand in the Supabase SQL editor). One random `attempt` id per form opening (in memory only, not linked to the order). Events: `opened`, `invalid` (+ which fields failed: browser check, Ceuta/Melilla, or server), `closed` (×, outside, Escape), `left` (page hidden; can repeat or come before `sent`), `sent`. Each carries the last field typed in, how many fields had something, the pack (1–3) and `from_ad`. Field names only, never values. Sentence added to /cookies. Tested on a local production build with the route intercepted; the route rejects bad payloads (400).
- **How to read it:** group by `attempt`; an attempt with `sent` is an order; otherwise its last event + `last_field` says where they stopped. Card payment chosen from the form shows as `left` (Stripe opens).

## 2026-11-23 (late morning) — Ads now mainland Spain only (Baleares, Canarias, Ceuta, Melilla excluded)

**Why (user):** shipping to Baleares costs more and takes longer, so the ads target mainland Spain only. **The site keeps shipping to Baleares and Canarias** (user's choice): only Ceuta/Melilla are refused (`lib/validation.ts`), and the shipping text stays "Península, Baleares y Canarias".

**What changed:** all 5 Presentación ad sets now exclude Ceuta and Melilla (cities), Islas Baleares (region 1017) and Canarias (region 1026), replacing the 19 Nov postcode exclusions. Included: Spain with the new location option ("home, recent"). Ages 25–65, VELLE_COMPRADORES_180D exclusion and Advantage+ audience unchanged; `targeting_automation.individual_setting.geo = 0` so the locations aren't treated as suggestions. Retargeting (paused) not touched: **it still targets all of Spain, so add the same 4 exclusions before turning it back on.**
- **The Ads Manager error:** "Actualiza la segmentación por lugar" (code 1870194). Meta removed the old "people who live in / recently in / travelling to" choice, and the 4 ad sets created on 12 Nov still had the old setting (`frequently_in, home`), so any edit failed to publish. Niño (edited by the user at 11:28) saved fine; the other 4 didn't.
- **How it was fixed:** with the user's OK as a one-off exception to the hands-off rule, Claude staged the new targeting on Reseñas, Montaje, Abuelos and Control through the MCP (no errors). Publishing through the MCP was blocked by Claude Code's permissions, so the user published with "Revisar y publicar" (~11:41). Read back live: all 5 have the same locations, no drafts left. Status right after: "Procesando" / "En revisión" (normal re-review).
- The user's Ads Manager drafts for Reseñas and Montaje carried `regional_regulated_categories = SPAIN_FINSERV`, which went out with the publish. The user found no regulated or financial category in either ad set. **Watch:** if Reseñas or Montaje spend clearly less than the other 3 after review, look at this first.

**Effect on data:** history is kept (same ad set IDs). A targeting edit restarts the learning phase, so expect unstable cost per result for ~3–5 days; don't judge or edit the ad sets until then. Audience is ~7 % smaller from 23 Nov; mark the date when comparing before/after. All 5 changed the same morning, so comparing ad sets against each other stays fair. Note: 1 of the 4 real sales so far (VEL-20261121-XUUR) was from Menorca, which the ads no longer reach (Meta didn't credit it to any ad).

## 2026-11-26 (morning) — Thursday read: 1 sale since the page fixes, cost per sale still ~2× break-even

Covers 23 Nov ~10:00 (e9f62db live) → 26 Nov ~09:30 Madrid. Nothing changed in Meta or on the site since 23 Nov.

**Orders (DB):** one new, **VEL-20261124-3D5I (24 Nov 14:12, San Sebastián de los Reyes, 2 cuadros, 79,90 €, COD, `cod_pending`, email given)**. Opened the form already on the 2-pack (not an upgrade from inside the form). Meta credits it to **6B** (its first sale). Confirmation by WhatsApp still to ask the user. Real sales since launch: **5** (4 × 1 cuadro, 1 × 2-pack), revenue 259,50 €.

**Form counter (`form_events`, all from ads):** only 3 attempts in 3 days.
- 24 Nov 14:12: opened on the 2-pack → sent in 21 s (the order above).
- 26 Nov 04:30: opened on the **3-pack**, filled 7 fields up to `province`, then **closed** (×/outside/Escape) after 35 s. Reopened at 04:32 and closed after 9 s with nothing typed. A lost 89,80 € order at the last step; no way to contact them (no values stored).
- No `invalid` events. Sent per opened: 1 of 3 (same as before). No-email share can't be read yet (the only order gave an email).

**Cookie box, ad visitors since 23 Nov 09:00:** 93 shown, 43 accepted (**46 %**, was 52 %), 18 rejected (19 %), 32 left without answering (**34 %**, was 31 %). Showing it after scroll/6 s didn't lower the no-answer share. "Shown" is counted on arrival, so it includes people who left before it appeared.

**Meta, Presentación by day (spend / outbound clicks / LPV / checkouts / purchases):** 23 Nov 25,85 € / 20 / 7 / 0 / 0 · 24 Nov 26,50 € / 24 / 8 / 1 / 1 · 25 Nov 23,85 € / 18 / 6 / 0 / 0 · 26 Nov (to ~09:30) 13,42 € / 13 / 6 / 0 / 0. CPM 15–20 € (was 9–11 € at launch). 23–26 Nov: **89,62 €, 75 clicks, 1 sale** (≈1,3 per 100 clicks, ≈1 before: no clear change from the page fixes).

**By ad (23–26 Nov, spend / clicks / LPV / checkouts / purchases):** **6B 18,43 € / 20 / 12 / 1 / 1** · 1B 17,66 € / 20 / 5 / 0 / 0 · 3A 16,92 € / 11 / 2 / 0 / 0 (CPM 26 €) · V0 v2 15,75 € / 12 / 0 LPV / 0 / 0 · 5B 11,50 € / 3 / 3 / 0 / 0 · 5A 6,70 € / 6 / 4 / 0 / 0 · rest under 1 € each.

**Totals 13 → 26 Nov morning:** Presentación ≈352,50 € + retargeting 1,19 € = **≈353,70 € for 5 real sales (≈71 € per sale, ROAS ≈0,73)**. Money kept from the 5 sales after frames and delivery: 4 × 33,90 € + 64,90 € ≈ 200 €, so ads are ≈150 € down.

**Stop rule check:** at 25 €/day spend reaches ≈615 € by end of 6 Dec. To earn that back, the ~10 remaining days need ≈415 € kept, i.e. ~12 single sales (or ~6 three-packs). Current pace ≈0,35 sales/day (1 in 3 days since the fixes) → about 3–4 more by 6 Dec. Not heading under 34 €. Counterpoint: Dec 2025 was this frame's best month (31 sales at 9,80 € on the old store, CPM 7–10 €), so the first week of December is the last fair test.

## 2026-11-26 (later) — Why it isn't selling: occasions, not saturation. Ads keep running to 6 Dec with a 3 Dec stop check

**Not saturation (checked, Meta, Oct 2025 → 26 Nov 2026):** total reach 110.535 people, frequency 2,5, out of ~25–30 M Spanish adults on FB/IG. Who sees the ads hasn't changed: mostly women 35–64, same placement mix (IG Reels/feed, FB feed/Reels) every month.

**Sales per 100 outbound clicks follow religious occasions:** Dec 2025 (Christmas) 4,0 · Feb–Mar 2026 (Lent / Semana Santa) 2,8–2,5 · May–Jun 2026 (no occasion) 1,7–1,5 · Nov 2026 velle.es 1,1 (5 real sales / 458 clicks; at June's rate we'd expect ~7, so within noise). The new site isn't the main problem.

**Dec 2025 price was the normal 39,99 € (user, 26 Nov):** "Liquidación" was only a campaign name, so that month's 9,80 € per sale came from Christmas, not a discount.

**What did change:** CPM 13,49 € now vs 8,32 € in Dec 2025 (same season), so clicks cost 0,77 € vs 0,39 €. Cause unclear; Meta seeing only ~half of purchases (consent) is a likely part.

**Decision (agreed with the user, 26 Nov):** keep Presentación at 25 €/day, no structure changes (avoid a learning reset right before the test). At 0,77 € per click, 2,3 sales per 100 clicks = break-even; Dec 2025 did 4,0.
- **Stop check Thu 3 Dec (morning):** no real sale from ads 1–3 Dec → user pauses the campaign.
- **Final check Mon 7 Dec:** cost per sale 1–6 Dec under ~34 € → continue to the Christmas cut-off; otherwise pause.

**Price stays 44,90 €** (39,90 € keeps 28,90 € per sale vs 33,90 € and needs ~2,7 sales per 100 clicks to break even; changing it now would mix the price effect with the Christmas effect).

**Stock (user, 26 Nov): no clearance before Christmas.** In January, after Reyes, decide with what is left (~190 units): clear it out (anything above the ~7 € delivery adds cash, frames are already paid) or keep it for Comuniones (Apr–Jun 2027); ask Beeping whether it charges for storage. Parish/shop bulk sales at a wholesale price can start now.

**Past customers:** the old store ran on Beeping (not Dropi); the numbers are in the user's WhatsApp. **The user sends the Christmas WhatsApps personally**, one by one; Claude doesn't build the link list.

**Log correction:** Nov 2025 wasn't 0 €: 81,72 € spent, 57 outbound clicks, 0 sales, outbound CTR 0,43 % (a weak ad, not a seasonal signal).

## 2026-12-01 (morning) — Tuesday read: 3 card sales since 26 Nov, best stretch so far; keep the 3 Dec / 7 Dec checks

Covers 26 Nov ~09:30 → 1 Dec ~midday Madrid. Nothing changed in Meta or on the site.

**Orders (DB):** 3 new **card** orders, all 1 cuadro, 44,90 €, `paid`: VEL-20261127-BIMR (27 Nov 09:46, Sevilla), VEL-20261127-B1B4 (27 Nov 23:21, Mataró), VEL-20261129-AQAP (29 Nov 13:08, Pamplona). B1B4 and AQAP each follow an ad visitor accepting cookies 1–5 min before. BIMR has no ad visit in the 50 min before it (a returning visitor or a WhatsApp to a past customer). Meta credits only 1 (27 Nov, 3A). **All 3 confirmed real by the user (1 Dec): shipped and paid through checkout.** Also 3 card checkouts left unpaid (28, 29, 30 Nov, `pending_payment`) and 4 COD forms opened, none sent (29 Nov: one left at `city` with 7 fields, one closed at `email` with 4; two left with nothing typed).

**Meta, Presentación by day (spend / outbound clicks / LPV / checkouts / purchases):** 26 Nov 25,39 € / 20 / 9 / 0 / 0 · 27 Nov 21,52 € / 21 / 6 / 1 / 1 · 28 Nov 15,04 € / 7 / 1 / 1 / 0 · 29 Nov 36,12 € / 36 / 25 / 2 / 0 · 30 Nov 28,83 € / 33 / 17 / 3 / 0 · 1 Dec (to midday) 14,44 € / 13 / 4 / 0 / 0. Outbound CTR ≈1,3 %, CPM 12,7–16,8 €. Only ≈48 % of outbound clicks become landing page views.

**By ad (26 Nov → 1 Dec):** V0 v2 30,10 € / 32 clicks / 1 checkout · 5A 27,54 € / 25 / 3 checkouts · 6B 26,18 € / 21 / 1 · 1B 25,47 € / 34 / 20 LPV / 0 checkouts · 3A 22,51 € / 13 / 2 / 1 purchase (CPM 24 €) · rest under 5 €.

**Since the 26 Nov read:** ≈128 €, ≈117 clicks, 3 sales → ≈43 € per sale, 2,6 sales per 100 clicks (break-even needs 2,3; before this it was 1,1). If BIMR wasn't from ads: ≈64 € per sale.

**Totals 13 Nov → 1 Dec midday:** ≈482 € for 8 real sales (≈60 € each), revenue 394,20 €, ≈302 € kept after frames and delivery → ads ≈180 € down.

**Recommendation to the user:** don't stop today; keep the agreed checks. Thu 3 Dec: no real ad sale 1–3 Dec → pause. Mon 7 Dec: cost per sale 1–6 Dec under ~34 € → continue to the Christmas cut-off, otherwise pause. Worst case from here to 7 Dec ≈150 € more.

**"Half the clicks don't load the page" is a measuring effect, not a slow page.** Meta's landing page view needs the pixel, and the pixel only loads after "Aceptar" (`components/MetaPixel.tsx`). Since 26 Nov our own counter saw 123 ad visitors arrive (≈95 % of 130 outbound clicks) and 53 accept (43 %), which matches LPV/clicks ≈48 %. Live page check (1 Dec, 390 px, no cache): ≈0,5 MB, 53 requests, first paint ≈2,9 s with a 1 s server response on the first load. Fine; nothing to fix for loading.

**CTR (todos) vs outbound CTR:** Ads Manager's "CTR (todos)" (2,4–3,7 % per ad set) counts every click: likes, comments, profile, "ver más", taps on the video. Only ≈1,3 % of impressions click through to velle.es (Control 3,69 % all vs 1,27 % outbound). The "over 2 % is good" rule of thumb is about link CTR.

**Why checkouts don't finish (1 Dec):** card, since 13 Nov: 10 real Stripe sessions opened, 4 paid (40 %); the 6 unpaid are 13, 16, 17, 28, 29, 30 Nov. COD since the counter (23 Nov): 7 forms opened, 1 sent. The COD drop-offs come late and fast: browser autofill fills 4–7 fields in under 20 s, then the person leaves the page or closes the form. So it's hesitation at the commitment step, not a hard form; too few cases to say more. The live Stripe sessions can't be read from here (`.env.local` has the test key).
- **Can they be contacted? No.** The Stripe sessions have no `consent_collection` or `after_expiration.recovery`, so Stripe keeps no email for an unfinished checkout. The COD form stores field names only, never values (as /cookies says). Only exception: if a card was **declined**, Stripe → Pagos shows the failed attempt with an email; one message about their own failed order is fine.
- Next step proposed to the user: build the "Abandoned carts" item from `docs/TODO.md` now.
- Stripe payment analytics (user's screenshot, to 29 Nov): card acceptance 100 %, no declined or failed payments. So all 6 unpaid sessions left before pressing "Pagar"; nobody to contact.
- **Bizum approved in Stripe live (user, 1 Dec).** Checkout already shows every method switched on in the dashboard; the Bizum logo was added to the badges under the buy button. Live Bizum test purchase still to do.
- **Bizum shows on the live Stripe page (user's test, 1 Dec).** Paying was refused ("El proveedor del método de pago ha rechazado tu método"), as expected: the user has no Bizum (Dutch bank). The paid path (order → paid on `async_payment_succeeded`) is still untested; watch the first real Bizum order. The test left one `pending_payment` order with a made-up address; ignore it.

**COD outcomes (user, 1 Dec):** Córdoba, Menorca and San Sebastián de los Reyes delivered and paid; **Alicante (VEL-20261119-WTIX) refused at the door.** So **7 real sales** since 13 Nov (≈482 € → ≈69 € each); COD refusals 1 of 4.

**Purchase events received by the pixel (26 Nov → 1 Dec):** 2 at 27 Nov ~23:00 (Mataró) and 2 at 29 Nov ~13:00 (Pamplona); none for the Sevilla order (no ad visit, no consent). Both ad-visitor purchases reached Meta, so a server-side Conversions API (legal only for visitors who accepted) would add almost nothing now. **Parked (user agrees, 1 Dec).** Each purchase arrived **twice**; `TrackPurchase` sends no `eventID`, so Meta can't drop the copy. Ads Manager still showed 1 purchase / 44,90 € on 27 Nov.

## To-dos

### Next session (start here)

**Next reads:** Thu 3 Dec morning (any real sale from ads 1–3 Dec? none → user pauses Presentación) and Mon 7 Dec (cost per sale 1–6 Dec under ~34 € → continue to the Christmas cut-off, else pause). Ask the user how the past-customer WhatsApps went and which orders came from them; Christmas cut-off (18 Dec proposed) still open. January: clearance vs keep stock for Comuniones.

**Thu 26 Nov read (agreed 23 Nov).** Page fixes live since 23 Nov ~10:00 (e9f62db), form counter since ~10:40 (4f98498). Claude only reads Meta; any change = steps for the user to do in Ads Manager.
1. [x] (done 26 Nov) Orders since 23 Nov (DB): how many, pack, how many with no email.
2. [x] (done 26 Nov) Form counter (`form_events`, group by `attempt`): opened → sent, and where the others stopped (last field, invalid fields, closed vs left).
3. [x] (done 26 Nov) Cookie box, ad visitors: left without answering (31 % before), accept rate (52 % before).
4. [x] (done 26 Nov) Meta: spend, outbound clicks, orders per 100 clicks (≈1 before). Cost per sale vs the 34 € break-even.
5. [ ] (26 Nov: replaced by the 3 Dec stop check / 7 Dec final check, see 26 Nov later entry) Stop rule: ad spend reaches ≈615 € by end of 6 Dec at 25 €/day; ~12 more sales needed by then to earn back the ad money. If cost per sale isn't heading under ~34 €, plan to stop ads and focus on past customers + Comuniones (Apr–Jun 2027) / parish and shop bulk sales.
6. [ ] Past customers (~92; same business, so LSSI 21.2 soft opt-in applies; user has phones and emails): Christmas WhatsApp + email drafted 23 Nov. One message per person: WhatsApp first (one by one from WhatsApp Business), email only if no phone or WhatsApp didn't arrive; opt-out line in each ("baja"), never contact opt-outs again. Links: `?utm_source=whatsapp|email&utm_campaign=clientes-navidad`. Ask whether they were sent and when; separate these orders from ad orders (ask the user which orders came from past customers, since the DB doesn't store UTMs).
7. [ ] Christmas delivery cut-off still to set by 30 Nov.

**Mon 23 Nov decisions:** user chose only (3) for now; (1) budget and (2) merge into one ad set without 6B are on hold, nothing changed in Meta. (3) Page audit done: [optimizacion-destino-2026-11-23.html](optimizacion-destino-2026-11-23.html). Proposed, not built: email optional in the COD form, 3-pack offer moved below the fields, WhatsApp button, cookie dialog after scroll/~6 s, price above the fold; 39,90 € price test is the user's call.

**Freeze until Mon 23 Nov (user, 20 Nov afternoon):** no more changes to Meta or the site until Monday's read. Daily reads only; report, don't propose changes.

**Sat 21 Nov plan:**
1. [ ] 6B: note whether it passed 36 € with no sale; raise it on Monday, not before.
2. [ ] Orders since 20 Nov midday; COD confirmations.
3. [ ] Accept rate from ads (52 % on day 1 of the dialog); checkouts started per 100 outbound clicks since the dialog + gallery.
4. [ ] Budget stays at 25 €/day unless the user decides otherwise.

**Mon 23 Nov decision (agreed with the user 20 Nov):** no structure change until then, so the cookie dialog can be read on its own. On Monday, from orders since 19 Nov ~18:45 (dialog live): (a) merge into one ad set at 25 €/day with 3A, 5A, 6B, 1B, V0 v2 and 1A (same posts, so likes and comments stay), and (b) budget: under ~30 € per sale → +20 % (30 €/day); 30–40 € → hold and make new videos like 3A/5A; over 45 € or no sales → look at the page or the offer, not the ads.

**Fri 20 Nov plan (agreed 19 Nov):**
1. [x] (done, see 20 Nov entry) Banner accept rate from ads since 13cd3bb went live (`consent_events`, `granted / shown`, `from_ad`) vs ~20 % before; how many denied.
2. [x] (done; confirmations still to ask) COD orders in the DB since 19 Nov midday, and whether the Córdoba/Alicante orders were confirmed by WhatsApp.
3. [x] (done) Meta: landing page views per day (1–6 before) and how many DB orders Meta credits to an ad.
4. [x] (too early, see 20 Nov entry) Checkouts started vs ad clicks, to see if the dialog put people off.
5. [ ] Budget stays at 25 €/day (Black Friday 65 €/day on hold). Revisit only with the user. CAPI (consenting visitors only) after Black Friday if the accept rate rises.

**Wed 18 Nov plan (agreed 17 Nov):**
1. [x] (done, see 18 Nov entry) Morning read: cash-on-delivery orders vs card checkouts since COD went live (17 Nov ~10:45 Madrid). Subtract the test Purchase from 17 Nov in Meta. Check orders in the DB (`cod_pending`) against Meta's Purchase count.
2. [ ] Retargeting `ES_RT_C_WARM` / Evaluación: spent 0,40 € on 16 Nov and 0 € on 17 Nov after the audience change. Find out why it isn't delivering.
3. [ ] **New product gallery** (`GALLERY` in `components/CuadroJesusProductClient.tsx`), shipped on one day and logged here for the before/after:
   - Slide 1: a 3–4 s off → on loop, **made by the user** from our existing videos (real frame, "Salmo"). Claude trims, loops smoothly, compresses to a muted MP4 (~200 KB, `preload` with the lit hero as poster so phones never see a blank box).
   - Then: features (current 2) → **size** (17,5 × 23,5 cm, in a hand or on a nightstand) → grandma reaction (current 4) → **reviews slide** (+500 familias, ★★★★★, 2 real quotes) → **in the box** (frame, USB cable with dimmer, packaging) → **peace-of-mind slide** (Paga al recibir · Envío gratis 24–72 h · Si llega dañado te enviamos otro · 14 días de devolución) → **packs slide** (Paga 2 y recibe 3 with prices) → boy at bedtime (current 5) → mother and daughter (current 7).
   - Claude makes the reviews, peace-of-mind and packs slides (same style as the retargeting images, `Imagenes Retargeting/src/build.mjs`).
   - Remove: catalogue image (current 3), joven (6), pareja (8), salmo (9), and both videos `encendido.mp4` and `oferta.mp4`: **the real frames say "Salmo 73:23" (confirmed by the user 17 Nov); those two videos say "Psalm 73:23"**, so they don't show what customers receive.
   - Needed from the user: the off → on clip, a size photo, an in-the-box photo, and whether it comes in a gift box.
   - Also check the "Míralo en casa" videos (`IN_ACTION_VIDEOS`) and the ad videos for "Psalm"; flag any that show it.
The Meta Ads connector went down mid-afternoon 13 Nov (CONNECT_TIMEOUT; Claude Docs also erroring). Campaigns keep running. If it still fails, the user should reconnect it in claude.ai → Settings → Connectors.
- [ ] Read the live body + headline of all 20 ads and confirm each matches its video.
- [ ] **Niño ads 6A/6B/6C:** they quoted Leonor's "Con mi hija…" over the boy video. The user edited the 3 ads by hand in Ads Manager (13 Nov) to credit "Carolina S., Sevilla ⭐⭐⭐⭐⭐". Unconfirmed: whether the quote is now Carolina's own ("Es nuestro pequeño ritual con mi hijo: rezar antes de dormir") or still Leonor's words with Carolina's name. The user said to leave it for now; check the live text and raise it only if it still says "hija". The edit also changed the creative IDs, so re-read them.
- [ ] Creative plan (Claude Doc + `navidad-2026-creative-plan.md` line ~234, V11 primary text) still has the Leonor quote. Sync it to whatever the live 6A/6B/6C text is.
- [ ] Check the 6 new image ads passed review; fix any rejection.
- [ ] Then delete `uploads/tmp-ads/thumb-*.jpg` (13 cover frames) from Supabase.
- [ ] First performance read around 16 Nov (day 3): per-ad cost per sale, add to cart → checkout → purchase.

### Fri 13 Nov
- [x] Activate Presentación and Evaluación (done 13 Nov; user chose to launch retargeting now too).
- [x] Website: customer video reviews, payment logos (no Bizum until approved), Vercel Analytics, pointer cursor. All pushed and live (5e9ea83, cc5eb85).
- [ ] Check every ad passed review; fix any rejection.
- [x] (done 13 Nov, 5e9ea83, as 9:16 videos; ticked 19 Nov) Product page: remove the duplicate José María review; add Clara Z. ("Mi hija Josefina ama su Luz de Cristo"), Fernanda M. ("Mi Yayo lloró cuando vio a Jesús al iluminarse"), Carolina S. ("Es nuestro pequeño ritual con mi hijo rezar antes de dormir") and Luz R. ("El mejor regalo que me han dado para Navidad", from V6A), with stills from the Ad 5 / V6A videos as photos.
- [ ] Payment-logo row under the buy button is built locally (not pushed); push it once Bizum is approved in Stripe.
- [ ] Bizum live test purchase once Stripe approves it.
- [ ] Delete `uploads/tmp-ads/thumb-*.jpg` from Supabase after review (`node --env-file=.env.local <scratchpad>/upthumbs.mjs <dir> --delete`, or from the Supabase dashboard).

### Launch day: Thu 12 Nov 2026 (goal: campaign live by end of day)

Videos are in `Apps/Cuadro de Jesus/Ads/Campaña Noviembre 2026/<Ad folder>/`. Export rules agreed 11 Nov: 1080×1920, 30 fps, offer and captions just below the centre (≈55–65% height), white text with a black border (no black box). Reviews, "500 familias" and "Quedan pocas unidades" are real; V0 stays unedited.

**Creative status (re-checked 12 Nov midday: all 14 files are 1080×1920, 30 fps, with audio)**

| Ad | Status |
| --- | --- |
| 1A, 1B Abuela | ✅ Ready (1080p, offer moved up, lowercase fixed) |
| 2A, 2B Abuelo | ✅ Ready (stray "·" gone from 2A) |
| 3A, 3B, 3C Para quién es | ✅ Ready ("Paga 2 y lleva 3" on all three) |
| 5A, 5B Reseñas | ✅ Ready. "Clara Z., Madrid" is correct (confirmed 12 Nov) |
| 6A, 6B, 6C Antes de dormir | ✅ Ready. Intentional format test (user, 12 Nov): 6A has no offer end card; black-box captions with the offer near the top vs white + border below centre on the other ads. Compare caption format/position when reading results |
| V6A Unboxing (retargeting) | ✅ Ready (offer "Paga 2 Lleva 3" near the top, fine for retargeting) |
| V0 Lampara Jesus Ad 2 | ✅ Runs as is (already 1080p) |

Optional, user's call: thicker border or soft shadow where text sits on the lit frame; open 2A on the hug clip to match "El abrazo que no esperaba".

**User, morning**
- [x] Fix 2A and re-export 5A, 5B, 6A, 6B, 6C, V6A.
- [x] Reconnect the "Meta ads Velle" connector (working again in Claude Code, 12 Nov).
- [x] Retargeting images approved (12 Nov).

**Claude**
- [x] Check the re-exported files (12 Nov: all 1080×1920, 30 fps).
- [x] I1, I5, I6 made (4:5 + 9:16) from the real V6A unboxing footage (frame off/on) and the Ad1 Abuela clip: `Campaña Noviembre 2026/Imagenes Retargeting/`, rebuild with `src/build.mjs`.
- [ ] Rebuild `ES_TEST_PROSPECCION_NAV26`, all PAUSED, 5 €/day per ad set (25 €/day), buyers excluded, UTMs `nav26-test` + per-ad `utm_content`, primary text and headlines from the creative plan:
  - `ES_TEST_CONTROL`: V0
  - `ES_TEST_ABUELOS`: 1A, 1B, 2A, 2B
  - `ES_TEST_MONTAJE`: 3A, 3B, 3C
  - `ES_TEST_RESENAS`: 5A, 5B
  - `ES_TEST_NINO`: 6A, 6B, 6C
- [ ] Ask the user before touching the old 10-26 ad sets (V0_REGALO, V0_PRESENCIA, V0_PACK, XMAS1, V5_ASMR): proposal is to reuse V0_REGALO as `ES_TEST_CONTROL` and archive the other four.
- [ ] Retargeting `ES_RT_C_WARM` (5 €/day): swap in V6A + the 3 images; keep or drop `ES_RT_V0_PACK` per the user.
- [ ] Set the start date to 12 Nov (ad sets are still scheduled for 2 Nov).
- [ ] Show the full structure to the user, then activate **only with their explicit OK**.

**Website before launch (added 11 Nov night; the site has none of these yet)**
- [ ] **Stripe live setup:** live keys in production env, Bizum enabled in live mode, live webhook `https://velle.es/api/webhooks/stripe` with `checkout.session.completed` + `async_payment_succeeded`, signing secret = `STRIPE_WEBHOOK_SECRET`. Business details, statement descriptor and payout account complete in the Stripe dashboard.
- [ ] **Real test purchase** (card and Bizum) on velle.es: order turns paid, confirmation email arrives, Meta Purchase event fires with the right value. Refund it.
- [ ] **Legal pages** (Spanish law, also checked by Stripe and Meta): Aviso legal (LSSI: owner name, NIF, address, email), Política de privacidad (RGPD), Política de cookies, Condiciones generales de venta (prices with IVA, delivery 24–72 h, 14-day desistimiento + withdrawal form, guarantee, link to /devoluciones). Links in the footer and at checkout. Needs from the user: legal name, NIF/CIF, postal address, contact email.
- [x] **Cookie banner** (12 Nov, not deployed yet): Meta Pixel loads only after "Aceptar"; Rechazar/Aceptar same weight, Configurar per purpose, footer "Configurar cookies" to withdraw (deletes _fbp/_fbc), /cookies policy page. No server-side Conversions API yet, so visitors who reject aren't counted.
- [ ] **Final touches:** user to list them; check mobile checkout end to end, the "Quedan pocas unidades" banner, and that every ad's `utm_content` lands on `/products/cuadro-jesus`.

**Still open from before (needed before activating)**
- [ ] Confirm "Velle" as DSA beneficiary and payor, or the legal company name.
- [ ] Bizum in Stripe **live** mode, live webhook endpoint + secret, and one real test purchase that fires the Meta Purchase event (see Checkout below).
- [x] "Publicidad" check on the Instagram post: closed 13 Nov. The user has never boosted a post on this account, and no ad in the readable accounts delivers it; nothing to pause.
- [ ] Push commit `9bf6970` (docs and report script only) with the next push to `main`.

**After launch:** Black Friday phase starts 20 Nov; V9 (cut from the phase 1 winner) and image I4 are due 18 Nov.

### Checkout (added 2026-11-02)
Past campaigns (Oct 2025 – Jun 2026) ran on the old store with COD (contrareembolso), 10–15% refused. velle.es is card-only (Stripe), so expect a higher cost per sale than those benchmarks.
1. ~~**Bizum:** enabled in the Stripe dashboard (2 Nov); Checkout shows it automatically. Webhook now waits for confirmed payment (`async_payment_succeeded`). Trust line added under the buy button.~~ `checkout.session.async_payment_succeeded` is already on the webhook endpoint (confirmed by the user, 2 Nov). Still to do:
   - [ ] Check Bizum is enabled in Stripe **live** mode, not only test mode.
   - [ ] Check the webhook with that event is the **live** endpoint for `https://velle.es/api/webhooks/stripe`, and its signing secret matches `STRIPE_WEBHOOK_SECRET` in production.
   - [ ] Deploy, make one real Bizum purchase on velle.es, check the order turns paid and the Meta Purchase event fires, then refund it.
2. **7-day card-only test** from the day the test campaign goes live. Track add to cart → started checkout → purchase in Ads Manager each day.
3. **Day 7 decision:** if many people start checkout but few pay, add COD (the warehouse offers it) as a second option with a 2–3 € surcharge. Otherwise stay card-only.

### Before each phase
- **User:** remove the watermarks from every creative before sending it.
- **By 30 Nov:** set the Christmas delivery cut-off (last order date to arrive by 24 Dec) from real carrier times. Needed for image I2 and the "Llega para Nochebuena" copy, and for the announcement bar on velle.es.
- **By 16 Dec:** set the Reyes cut-off (last order date to arrive by 6 Jan). Needed for image I3, and to decide when the Reyes ads stop.

### Answered 2026-10-26
- **Delivery:** not in the 4 € unit cost; the courier costs 6–8 € per order and shipping is free for the customer. The budget now uses 7 € per order: break-even 34 € per sale, realistic profit about 2.700 €.
- **Black Friday:** no extra discount for now; pack 3 only.
- **AI disclosure:** ads won't be marked as AI. The user will remove every watermark from the creatives.
- **Scripts:** `check.mjs` and `setup-test-phase.mjs` deleted; the Meta Ads MCP builds the campaigns. `npm run meta:report` stays.

### Once running (from the plan)
- Daily check: per-ad cost per sale against the rules (target 18 €, pause at 36 € with no sale, stop-loss 30 €, break-even 34 €).
- Scale winners +20% every 48 h while under 18 €; never change budgets without the user's OK.
- Phase changes: Black Friday 20 Nov (65 €/day), Navidad 2 Dec (70 €/day), Reyes 21 Dec (30 €/day), end 4 Jan.
- Watch stock daily; slow down below about 40 frames.
- Keep the Claude Doc and `navidad-2026-campaign-report.md` in sync after every doc edit.

## Past Cuadro de Jesús results by month (all campaigns, this account)

| Month | Campaigns | Spend | Sales | Cost per sale | ROAS | CPM |
| --- | --- | --- | --- | --- | --- | --- |
| Oct 2025 | Testeo 3 | 73 € | 4 | 18,32 € | 2.3 | 8,23 € |
| Nov 2025 | Testeo 3 | 82 € | 0 | — | 0 | 6,16 € |
| Dec 2025 | Testeo 3 + Liquidación | 304 € | 31 | 9,80 € | 5.3 | 7,27–9,81 € |
| Feb 2026 | Febrero2026 | 90 € | 6 | 14,92 € | 3.1 | 7,76 € |
| Mar 2026 | Febrero2026 | 485 € | 27 | 17,95 € | 2.6 | 6,77 € |
| May 2026 | Mayo 2026 | 231 € | 8 | 28,85 € | 1.6 | 8,97 € |
| Jun 2026 | Mayo 2026 | 584 € | 16 | 36,52 € | 1.2 | 7,09 € |

Total 1.848 € for 92 sales (20,09 € each). CTR stayed between 2.2% and 3.7% every month.
