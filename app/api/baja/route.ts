import { NextResponse } from "next/server";
import { emailFromLink, recordUnsubscribe } from "@/lib/unsubscribe";

// POST /api/baja?e=…&t=… — unsubscribes that email from offer emails.
// Two callers: the button on /baja (a form post, answered with a redirect
// back to the page) and Gmail's/Hotmail's one-click button (RFC 8058: body
// "List-Unsubscribe=One-Click", answered with a plain 200).
export async function POST(req: Request) {
  const url = new URL(req.url);
  const email = emailFromLink(url.searchParams.get("e"), url.searchParams.get("t"));
  const fromPage = url.searchParams.get("desde") === "pagina";
  if (!email) {
    return fromPage
      ? NextResponse.redirect(new URL("/baja?error=1", url), 303)
      : NextResponse.json({ error: "Enlace no válido" }, { status: 400 });
  }

  try {
    await recordUnsubscribe(email);
  } catch (err) {
    console.error("Unsubscribe failed", err);
    return fromPage
      ? NextResponse.redirect(new URL("/baja?error=2", url), 303)
      : NextResponse.json({ error: "No se pudo guardar la baja" }, { status: 500 });
  }
  return fromPage ? NextResponse.redirect(new URL("/baja?hecho=1", url), 303) : new NextResponse(null, { status: 200 });
}
