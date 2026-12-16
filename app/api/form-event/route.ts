import { NextResponse } from "next/server";
import { z } from "zod";
import { insertFormEvent } from "@/lib/db";

// Anonymous pay-on-delivery form counter (see migration 0008): which step an
// attempt reached and the last field typed in. Field names only, never what
// was typed; no cookie, IP or user agent is stored, so it needs no consent.
const FIELD_NAMES = ["name", "phone", "email", "line1", "line2", "postalCode", "city", "province"] as const;
const field = z.enum(FIELD_NAMES);

const schema = z.object({
  attempt: z.string().uuid(),
  event: z.enum(["opened", "invalid", "closed", "left", "sent"]),
  lastField: field.nullable().optional(),
  fieldsFilled: z.number().int().min(0).max(FIELD_NAMES.length).nullable().optional(),
  invalidFields: z.array(field).max(FIELD_NAMES.length).optional(),
  // 1–3 = cuadros; 4 or 8 = tarjetas aromáticas (Pack 4 / Pack 8, 16 Dec 2026).
  pack: z.number().int().min(1).max(8).nullable().optional(),
  fromAd: z.boolean().optional(),
});

export async function POST(req: Request) {
  // sendBeacon posts text/plain, so read the raw body.
  const raw = await req.text().catch(() => "");
  let json: unknown = null;
  try {
    json = JSON.parse(raw);
  } catch {}
  const parsed = schema.safeParse(json);
  if (!parsed.success) return new NextResponse(null, { status: 400 });
  const b = parsed.data;

  try {
    await insertFormEvent({
      attempt: b.attempt,
      event: b.event,
      lastField: b.lastField ?? null,
      fieldsFilled: b.fieldsFilled ?? null,
      invalidFields: b.invalidFields?.length ? [...new Set(b.invalidFields)].join(",") : null,
      pack: b.pack ?? null,
      fromAd: b.fromAd === true,
    });
  } catch (err) {
    // A lost count must never break the form.
    console.error("form event insert failed", err);
  }
  return new NextResponse(null, { status: 204 });
}
