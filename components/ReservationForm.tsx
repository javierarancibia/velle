"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { trackMetaPixelEvent } from "@/lib/metaPixel";

// Reservation without payment (17 Dec 2026), shared by the January test pages
// (Pimpi, tarjetas). It posts product + SKU (+ details, e.g. the breed) to
// /api/reserva; pack and price are the server's. On success it counts a Lead
// in Meta, with the reservation id as eventID.

type FormState = "idle" | "sending" | "done";

export type ReservationTheme = {
  ink: string; // text
  accent: string; // submit button
  soft: string; // background of the note box
  overlay: string; // backdrop behind the dialog
  focus: string; // input border on focus (hex)
  heading?: CSSProperties; // font of headings and the submit button
};

interface Props {
  productSlug: string;
  sku: string;
  details?: Record<string, string>;
  title: ReactNode; // "Reserva tus 3 cajas" (may carry a logo)
  subtitle: string; // "96 estrellas · 19,95 € · envío gratis"
  note: string; // what happens next, above the fields
  consentText: string; // shown only when there is an email
  pixelName: string; // content_name of the Lead event
  valueCents: number;
  theme: ReservationTheme;
  preview?: ReactNode; // what they get, above the note
  doneIcon?: ReactNode;
  doneText: string;
  onClose: () => void;
}

// utm_* from the ad link, saved with the reservation (which ad brought it).
function utmFromUrl(): Record<string, string> {
  const found: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((v, k) => {
    if (k.startsWith("utm_") && k.length <= 40) found[k] = v.slice(0, 200);
  });
  return found;
}

export default function ReservationForm(props: Props) {
  const { productSlug, sku, details, title, subtitle, note, consentText, pixelName, valueCents, theme: T, preview, doneIcon, doneText, onClose } = props;
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [email, setEmail] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setError(null);
    setFieldErrors({});
    try {
      const res = await fetch("/api/reserva", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          productSlug,
          sku,
          details,
          name: String(f.get("name") ?? ""),
          phone: String(f.get("phone") ?? ""),
          email: String(f.get("email") ?? ""),
          marketingConsent: f.get("consent") === "on",
          website: String(f.get("website") ?? ""),
          utm: utmFromUrl(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fe = json?.error?.fieldErrors as Record<string, string[]> | undefined;
        if (fe) {
          setFieldErrors(Object.fromEntries(Object.entries(fe).map(([k, v]) => [k, v[0]])));
          setError("Revisa los campos marcados.");
        } else setError("No se pudo guardar la reserva. Inténtalo de nuevo.");
        setState("idle");
        return;
      }
      trackMetaPixelEvent(
        "Lead",
        { content_name: pixelName, content_ids: [sku], value: valueCents / 100, currency: "EUR" },
        json?.id ? { eventID: `reserva-${json.id}` } : undefined
      );
      setState("done");
    } catch {
      setError("No se pudo guardar la reserva. Inténtalo de nuevo.");
      setState("idle");
    }
  }

  const input = "mt-1 w-full rounded-xl border-2 px-4 py-3 text-base outline-none";
  const border = (field: string): CSSProperties => ({ borderColor: fieldErrors[field] ? "#d33" : "#E3E3E8" });
  const onFocus = (e: React.FocusEvent<HTMLInputElement>) => (e.currentTarget.style.borderColor = T.focus);
  const onBlur = (field: string) => (e: React.FocusEvent<HTMLInputElement>) =>
    (e.currentTarget.style.borderColor = fieldErrors[field] ? "#d33" : "#E3E3E8");

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" style={{ background: T.overlay }} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reservar sin pagar"
        className="w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-6"
        style={{ color: T.ink }}
        onClick={(e) => e.stopPropagation()}
      >
        {state === "done" ? (
          <div className="text-center py-6">
            {doneIcon}
            <h2 className="mt-4 text-3xl" style={T.heading}>
              ¡Reservado!
            </h2>
            <p className="mt-3 leading-relaxed">{doneText}</p>
            <button type="button" onClick={onClose} className="mt-6 rounded-full px-8 py-3 font-bold text-white" style={{ background: T.accent }}>
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl" style={T.heading}>
                  {title}
                </h2>
                <p className="text-sm opacity-80">{subtitle}</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none opacity-60">
                ×
              </button>
            </div>
            {preview ? <div className="mt-4">{preview}</div> : null}
            <p className="mt-4 rounded-xl p-3 text-sm leading-relaxed" style={{ background: T.soft }}>
              {note}
            </p>

            <label className="mt-4 block text-sm font-semibold">
              Nombre
              <input name="name" autoComplete="name" required className={input} style={border("name")} onFocus={onFocus} onBlur={onBlur("name")} />
            </label>
            {fieldErrors.name ? <p className="mt-1 text-xs text-red-600">Escribe tu nombre</p> : null}

            <label className="mt-3 block text-sm font-semibold">
              WhatsApp
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="612 345 678"
                required
                className={input}
                style={border("phone")}
                onFocus={onFocus}
                onBlur={onBlur("phone")}
              />
            </label>
            {fieldErrors.phone ? <p className="mt-1 text-xs text-red-600">Teléfono no válido (móvil español)</p> : null}

            <label className="mt-3 block text-sm font-semibold">
              Email <span className="font-normal opacity-70">(opcional)</span>
              <input
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
                style={border("email")}
                onFocus={onFocus}
                onBlur={onBlur("email")}
              />
            </label>
            {fieldErrors.email ? <p className="mt-1 text-xs text-red-600">Email no válido</p> : null}

            {email.trim() ? (
              <label className="mt-3 flex items-start gap-2 text-sm leading-snug">
                <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4" />
                <span>{consentText}</span>
              </label>
            ) : null}

            {/* Honeypot: hidden from people, bots fill it. */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-5 w-full rounded-full py-4 text-lg text-white disabled:opacity-60"
              style={{ ...T.heading, background: T.accent }}
            >
              {state === "sending" ? "Reservando…" : "Reservar sin pagar"}
            </button>
            <p className="mt-3 text-center text-xs opacity-70">
              Usamos tus datos solo para tu reserva.{" "}
              <Link href="/privacidad" className="underline">
                Privacidad
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
