import { NextResponse } from "next/server";
import { createReservation } from "@/lib/db";
import { notifyOperatorOfReservation } from "@/lib/notify";
import { RESERVABLE } from "@/lib/reservations";
import { normalizeSpanishPhone, reservationRequestSchema } from "@/lib/validation";

// POST: a reservation without payment (17 Dec 2026), for the January demand
// tests. Pack and price come from lib/reservations.ts, never from the
// browser. Saved in `reservations` (migration 0016); the operator gets an
// email with a ready-made WhatsApp thank-you.
export async function POST(req: Request) {
  const parsed = reservationRequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const input = parsed.data;
  // Honeypot filled: pretend it worked so the bot moves on.
  if (input.website) return NextResponse.json({ ok: true });

  const product = RESERVABLE[input.productSlug];
  const pack = product?.pack(input.sku);
  if (!product || !pack) return NextResponse.json({ error: "Pack not found" }, { status: 404 });
  // What was chosen besides the pack (tarjetas: the design), checked per product.
  const details = product.details ? product.details(input.details) : null;
  if (product.details && !details) return NextResponse.json({ error: "Invalid details" }, { status: 400 });

  const email = input.email?.trim().toLowerCase() || null;
  let reservation;
  try {
    reservation = await createReservation({
      productSlug: input.productSlug,
      sku: input.sku,
      packLabel: pack.label,
      priceCents: pack.priceCents,
      customerName: input.name,
      customerPhone: normalizeSpanishPhone(input.phone)!,
      customerEmail: email,
      // Only counts with an email to write to; the wording is the server's own.
      marketingConsentText: input.marketingConsent === true && email ? product.consentText : null,
      utm: input.utm && Object.keys(input.utm).length ? input.utm : null,
      details,
    });
  } catch (err) {
    console.error("Reservation insert failed", err);
    return NextResponse.json({ error: "No se pudo guardar la reserva" }, { status: 500 });
  }

  // The reservation is saved either way; a failed email must not lose it.
  const chosen = details && product.describe ? product.describe(details) : null;
  await notifyOperatorOfReservation(reservation, product.brand, chosen).catch((err) =>
    console.error(`Reservation operator email failed for ${reservation.id}`, err)
  );

  return NextResponse.json({ ok: true, id: reservation.id });
}
