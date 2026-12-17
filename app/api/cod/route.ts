import { NextResponse } from "next/server";
import { createCodOrder, getProductBySlug, getVariantById } from "@/lib/db";
import { notifyOperatorOfCodOrder, sendCustomerEmail } from "@/lib/notify";
import { customerEmailBlocker } from "@/lib/customerEmails";
import { saleVariantClosed } from "@/lib/cuadroJesus";
import { MARKETING_CONSENT_TEXT, PACKS, RETRATO_SLUG, type RetratoSku } from "@/lib/retrato";
import type { Personalization } from "@/lib/types";
import { codOrderRequestSchema, normalizeSpanishPhone } from "@/lib/validation";

// Cash on delivery (contrareembolso), Spain only, for the cuadro and (since
// 16 Dec 2026) the tarjetas aromáticas. No payment here: the order is saved
// as 'cod_pending', the customer gets the "pago al recibir" email (cuadro
// only) and the operator gets a WhatsApp link to confirm.
export async function POST(req: Request) {
  const parsed = codOrderRequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const input = parsed.data;
  // Honeypot filled: pretend it worked so the bot moves on.
  if (input.website) return NextResponse.json({ orderNumber: null });

  const isTarjetas = input.productSlug === RETRATO_SLUG;
  const product = await getProductBySlug(isTarjetas ? RETRATO_SLUG : "cuadro-jesus");
  const variant = await getVariantById(input.variantId);
  if (!product || !variant || variant.product_id !== product.id || !variant.active) {
    return NextResponse.json({ error: "Variant not found" }, { status: 404 });
  }
  if (saleVariantClosed(variant)) {
    return NextResponse.json({ error: "La rebaja de Navidad ha terminado" }, { status: 410 });
  }

  // Tarjetas: the design is required, shipping depends on the pack and is
  // added to what the courier collects, and Canarias is out (the page says so).
  let personalization: Personalization | undefined;
  let shippingCents = 0;
  if (isTarjetas) {
    const sku = variant.sku as RetratoSku | null;
    if (!sku || !(sku in PACKS)) return NextResponse.json({ error: "Variant not found" }, { status: 404 });
    if (!input.design) {
      return NextResponse.json({ error: { fieldErrors: { design: ["Elige un diseño"] } } }, { status: 400 });
    }
    if (/^(35|38)/.test(input.postalCode)) {
      return NextResponse.json({ error: { fieldErrors: { postalCode: ["No enviamos a Canarias"] } } }, { status: 400 });
    }
    personalization = { kind: "tarjetas-aromaticas", sku, design: input.design };
    shippingCents = PACKS[sku].shippingCents;
  }

  const phone = normalizeSpanishPhone(input.phone)!;
  const order = await createCodOrder({
    productId: product.id,
    variantId: variant.id,
    customerName: input.name,
    customerEmail: input.email?.trim().toLowerCase() || null,
    customerPhone: phone,
    // Same shape Stripe gives card orders, so the admin and emails read both.
    shippingAddress: {
      name: input.name,
      line1: input.line1,
      line2: input.line2 || null,
      postal_code: input.postalCode,
      city: input.city,
      state: input.province || null,
      country: "ES",
      phone,
    },
    amountTotalCents: variant.price_cents + shippingCents,
    currency: variant.currency,
    upgradedInForm: input.upgraded === true,
    personalization,
    // Only counts with an email to write to; the wording is the server's own.
    marketingConsentText:
      isTarjetas && input.marketingConsent === true && input.email?.trim() ? MARKETING_CONSENT_TEXT : null,
  });

  // The order is saved either way; a failed email must not lose the sale.
  // Email is optional: without one the customer only hears from us by WhatsApp.
  await Promise.all([
    order.customer_email && !customerEmailBlocker(order, "confirmation")
      ? sendCustomerEmail(order, "confirmation", { idempotencyKey: `order-confirmation/${order.id}` }).catch((err) =>
          console.error(`COD confirmation email failed for ${order.order_number}`, err)
        )
      : null,
    notifyOperatorOfCodOrder(order, variant.label).catch((err) =>
      console.error(`COD operator email failed for ${order.order_number}`, err)
    ),
  ]);

  return NextResponse.json({ orderNumber: order.order_number });
}
