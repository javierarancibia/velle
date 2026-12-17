import { NextResponse } from "next/server";
import { attachStripeSession, createPendingOrder, getProductBySlug, getVariantById } from "@/lib/db";
import { SHIP_COUNTRIES, SHIP_COUNTRIES_CUADRO_JESUS, stripe } from "@/lib/stripe";
import { checkoutRequestSchema } from "@/lib/validation";
import { designById, EDITION, PACKS } from "@/lib/retrato";
import { isSaleVariant, SALE, saleVariantClosed } from "@/lib/cuadroJesus";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = checkoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { productSlug, variantId, personalization } = parsed.data;

  const product = await getProductBySlug(productSlug);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const variant = await getVariantById(variantId);
  if (!variant || variant.product_id !== product.id || !variant.active) {
    return NextResponse.json({ error: "Variant not found for this product" }, { status: 404 });
  }
  if (saleVariantClosed(variant)) {
    return NextResponse.json({ error: "La rebaja de Navidad ha terminado" }, { status: 410 });
  }

  if (personalization.kind !== productSlug) {
    return NextResponse.json({ error: "Personalization does not match product" }, { status: 400 });
  }

  // Tarjetas aromáticas: el pack elegido en la landing tiene que ser esta variante.
  if (personalization.kind === "tarjetas-aromaticas" && variant.sku !== personalization.sku) {
    return NextResponse.json({ error: "Pack does not match variant" }, { status: 400 });
  }

  const order = await createPendingOrder({ productId: product.id, variantId: variant.id, personalization });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  // Prices are re-fetched from our own DB above (never trusted from the
  // client). Prefer a pre-created Stripe Price (variant.stripe_price_id,
  // set manually in the Stripe dashboard); fall back to inline price_data
  // so checkout still works before that manual setup step is done.
  // Tarjetas aromáticas: el diseño elegido va en la descripción de la línea, así se ve
  // en la página de pago y en el pago dentro del panel de Stripe.
  const retrato = personalization.kind === "tarjetas-aromaticas" ? personalization : null;
  const lineDescription = retrato
    ? `Diseño: ${designById(retrato.design)?.label ?? retrato.design} · Envío a partir del ${EDITION.shipFrom}`
    : undefined;

  const lineItem = variant.stripe_price_id
    ? { price: variant.stripe_price_id, quantity: 1 }
    : {
        price_data: {
          currency: variant.currency,
          unit_amount: variant.price_cents,
          product_data: { name: `${product.name} — ${variant.label}`, description: lineDescription },
        },
        quantity: 1,
      };

  // Productos que se venden en España (página en español, envío solo a ES).
  const spanish = productSlug === "cuadro-jesus" || productSlug === "tarjetas-aromaticas";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [lineItem],
    metadata: { order_id: order.id, order_number: order.order_number },
    success_url: `${siteUrl}/checkout/success?order=${order.order_number}`,
    // Back to the page they came from (the sale has its own).
    cancel_url: isSaleVariant(variant) ? `${siteUrl}${SALE.path}` : `${siteUrl}/products/${productSlug}`,
    shipping_address_collection: {
      allowed_countries: spanish ? SHIP_COUNTRIES_CUADRO_JESUS : SHIP_COUNTRIES,
    },
    // The Spanish pages keep Stripe's own page in the same language.
    locale: spanish ? "es" : undefined,
    // Tarjetas aromáticas: el envío depende del pack (lib/retrato.ts) y se
    // cobra aquí, como línea aparte en la página de pago.
    shipping_options: retrato
      ? [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              fixed_amount: { amount: PACKS[retrato.sku].shippingCents, currency: "eur" },
              display_name:
                PACKS[retrato.sku].shippingCents === 0 ? "Envío gratis con seguimiento (PostNL)" : "Envío con seguimiento (PostNL)",
            },
          },
        ]
      : undefined,
    // Tarjetas aromáticas: fecha de envío junto al botón de pagar.
    custom_text: retrato
      ? {
          submit: {
            message: `Primera edición: envío a partir del ${EDITION.shipFrom}. Solo enviamos a España peninsular y Baleares.`,
          },
        }
      : undefined,
    // No Spanish IVA registration yet (decided 12 Nov 2026), so Stripe Tax is
    // off for the cuadro. Switch it back on once a registration is added in
    // Stripe > Tax.
    // Couriers in Spain need a phone number for delivery; it lands in the
    // order shipping_address via the webhook.
    phone_number_collection: { enabled: spanish },
    automatic_tax: { enabled: !spanish },
    customer_email: undefined,
  });

  if (!session.url) {
    return NextResponse.json({ error: "Stripe did not return a checkout URL" }, { status: 502 });
  }

  await attachStripeSession(order.id, session.id);

  return NextResponse.json({ url: session.url });
}
