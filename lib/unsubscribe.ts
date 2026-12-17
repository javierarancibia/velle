import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE } from "./emails/shared";
import { supabase } from "./supabase";

// Unsubscribe from offer emails (17 Dec 2026). Server only.
//
// Every offer email carries a link to /baja with the email and a signature,
// so nobody can unsubscribe someone else by guessing. The signature is an
// HMAC keyed with the Supabase service-role key (already a server secret in
// Vercel; rotating it only invalidates old links). /baja shows a button that
// POSTs to /api/baja, so mail scanners that open links don't unsubscribe
// anyone. /api/baja also answers Gmail's and Hotmail's one-click button
// (RFC 8058), via the headers from unsubscribeHeaders().
//
// Before sending an offer: drop every address in unsubscribedEmails().

function secret(): string {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY no está configurada");
  return key;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function sign(email: string): string {
  return createHmac("sha256", secret()).update(`baja:${normalizeEmail(email)}`).digest("base64url");
}

// The email travels base64url-encoded, so it doesn't sit in plain text in
// the address bar or in access logs.
function query(email: string): string {
  const e = Buffer.from(normalizeEmail(email)).toString("base64url");
  return `e=${e}&t=${sign(email)}`;
}

// The email from a link's ?e=&t=, or null if the link is not ours.
export function emailFromLink(e: string | null | undefined, t: string | null | undefined): string | null {
  if (!e || !t) return null;
  const email = normalizeEmail(Buffer.from(e, "base64url").toString("utf8"));
  if (!email.includes("@")) return null;
  const expected = Buffer.from(sign(email));
  const given = Buffer.from(t);
  return expected.length === given.length && timingSafeEqual(expected, given) ? email : null;
}

// The link that goes in the footer of every offer email.
export function unsubscribeUrl(email: string): string {
  return `${SITE}/baja?${query(email)}`;
}

// Pass as `headers` to resend.emails.send() for every offer email.
export function unsubscribeHeaders(email: string): Record<string, string> {
  return {
    "List-Unsubscribe": `<${SITE}/api/baja?${query(email)}>, <mailto:info@velle.es?subject=Baja>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

export async function recordUnsubscribe(email: string): Promise<void> {
  const { error } = await supabase
    .from("marketing_unsubscribes")
    .upsert({ email: normalizeEmail(email) }, { onConflict: "email", ignoreDuplicates: true });
  if (error) throw error;
}

export async function unsubscribedEmails(): Promise<Set<string>> {
  const { data, error } = await supabase.from("marketing_unsubscribes").select("email");
  if (error) throw error;
  return new Set((data ?? []).map((r) => r.email as string));
}
