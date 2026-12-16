"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useEffectEvent, useRef, useState } from "react";
import { formatPrice } from "@/lib/format";
import type { ProductVariantRow } from "@/lib/types";

interface Props {
  variant: ProductVariantRow;
  // Bigger pack offered in one tap above the order button (20 Nov 2026: every
  // buyer so far chose 1 cuadro and went straight here). Omit to hide it.
  upgrade?: ProductVariantRow;
  onClose: () => void;
  // Card payment for whichever pack is chosen in the form. Omit to hide the
  // link (tarjetas aromáticas: pay on delivery only).
  onPayByCard?: (variant: ProductVariantRow) => void;
  // Shipping added to what the courier collects (default 0: "Envío gratis").
  shippingCents?: number;
  // Product-specific fields sent with the order, e.g. { productSlug, design }.
  extra?: Record<string, unknown>;
  // Line under the pack in the header, e.g. "Diseño: Teckel".
  detail?: string;
  // Extra sentence in the "No pagas nada ahora" box, e.g. the shipping date.
  note?: string;
  // No shipping to Canarias (tarjetas aromáticas).
  noCanarias?: boolean;
  // Picture of what's being ordered, above the "No pagas nada ahora" box.
  preview?: React.ReactNode;
  // Wording of an unticked "ofertas por email" box, shown once an email is
  // typed (it only counts with one). Omit to hide it.
  marketingConsentLabel?: string;
}

// Pack size from the variant label ("1 cuadro", "3 cuadros", "Pack 4").
const qtyOf = (v: ProductVariantRow) => parseInt(v.label.replace(/^\D+/, ""), 10) || 1;

const FIELDS = [
  { name: "name", label: "Nombre y apellidos", autoComplete: "name", required: true },
  { name: "phone", label: "Teléfono (WhatsApp)", autoComplete: "tel", type: "tel", inputMode: "tel", required: true },
  { name: "email", label: "Email (opcional)", autoComplete: "email", type: "email", inputMode: "email", required: false },
  { name: "line1", label: "Dirección (calle, número, piso)", autoComplete: "address-line1", required: true },
  { name: "line2", label: "Más datos de la dirección (opcional)", autoComplete: "address-line2", required: false },
  { name: "postalCode", label: "Código postal", autoComplete: "postal-code", inputMode: "numeric", required: true, half: true },
  { name: "city", label: "Ciudad", autoComplete: "address-level2", required: true, half: true },
  { name: "province", label: "Provincia", autoComplete: "address-level1", required: false },
] as const;

const FIELD_ERRORS: Record<string, string> = {
  name: "Escribe tu nombre y apellidos.",
  phone: "Revisa el teléfono: 9 cifras, por ejemplo 612 345 678.",
  email: "Revisa el email.",
  line1: "Escribe tu dirección.",
  postalCode: "Revisa el código postal (5 cifras).",
  city: "Escribe tu ciudad.",
};

type FieldName = (typeof FIELDS)[number]["name"];
const FIELD_NAMES = FIELDS.map((f) => f.name) as readonly string[];
const isFieldName = (n: string): n is FieldName => FIELD_NAMES.includes(n);

// Anonymous form counter (app/api/form-event, migration 0008, 23 Nov 2026):
// where people give up. Sends field NAMES and counts only, never what was
// typed. sendBeacon still delivers when the page is being hidden or closed.
type FormEvent = "opened" | "invalid" | "closed" | "left" | "sent";
function sendFormEvent(body: Record<string, unknown>) {
  const json = JSON.stringify(body);
  try {
    if (navigator.sendBeacon?.("/api/form-event", json)) return;
  } catch {}
  fetch("/api/form-event", { method: "POST", body: json, keepalive: true }).catch(() => {});
}

// The server refuses 51xxx/52xxx too (lib/validation.ts); this gives the reason.
const NO_SHIPPING_MSG = "Lo sentimos, de momento no enviamos a Ceuta ni Melilla.";
const NO_SHIPPING_MSG_CANARIAS = "Lo sentimos, de momento no enviamos a Canarias, Ceuta ni Melilla.";

// Cash-on-delivery order form (bottom sheet on phones, dialog on desktop).
// Spain only. Card payment stays available through the link at the bottom.
export default function CodOrderForm({
  variant: opened,
  upgrade,
  onClose,
  onPayByCard,
  shippingCents = 0,
  extra,
  detail,
  note,
  noCanarias = false,
  preview,
  marketingConsentLabel,
}: Props) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  // The fields are uncontrolled, so switching pack keeps what's been typed.
  const [upgraded, setUpgraded] = useState(false);
  const [hasEmail, setHasEmail] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canUpgrade = !!upgrade && qtyOf(upgrade) > qtyOf(opened);
  const variant = upgraded && upgrade ? upgrade : opened;
  const fmt = (cents: number) => formatPrice(cents, variant.currency, "es-ES");
  // What the courier collects: pack price plus shipping.
  const price = fmt(variant.price_cents + shippingCents);

  // Form counter state. Refs, so the page-hidden listener reads current values.
  const formRef = useRef<HTMLFormElement>(null);
  const attemptRef = useRef<string | null>(null);
  const lastFieldRef = useRef<FieldName | null>(null);
  const sentRef = useRef(false);
  const pendingInvalid = useRef<Set<FieldName>>(new Set());

  const track = (event: FormEvent, invalidFields?: FieldName[]) => {
    if (!attemptRef.current) return;
    const form = formRef.current;
    const filled = form
      ? FIELD_NAMES.filter((n) => String(new FormData(form).get(n) ?? "").trim() !== "").length
      : null;
    sendFormEvent({
      attempt: attemptRef.current,
      event,
      lastField: lastFieldRef.current,
      fieldsFilled: filled,
      invalidFields,
      pack: qtyOf(variant),
      fromAd: new URLSearchParams(window.location.search).has("fbclid"),
    });
  };
  // Effect-safe version: the page-hidden listener always sees the current pack.
  const trackFromEffect = useEffectEvent((event: FormEvent) => track(event));

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("input")?.focus();

    attemptRef.current = crypto.randomUUID?.() ?? null;
    trackFromEffect("opened");
    const onHidden = () => {
      if (document.visibilityState === "hidden" && !sentRef.current) trackFromEffect("left");
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  function close() {
    if (!sentRef.current) track("closed");
    onClose();
  }

  // The browser's own required/email check blocks the submit and fires
  // "invalid" once per bad field; group them into one event.
  function onInvalidField(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    if (!isFieldName(name)) return;
    if (pendingInvalid.current.size === 0) {
      setTimeout(() => {
        track("invalid", [...pendingInvalid.current]);
        pendingInvalid.current.clear();
      }, 0);
    }
    pendingInvalid.current.add(name);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrors([]);
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const postalCode = (data.postalCode ?? "").trim();
    if (/^5[12]/.test(postalCode) || (noCanarias && /^(35|38)/.test(postalCode))) {
      track("invalid", ["postalCode"]);
      setErrors([noCanarias ? NO_SHIPPING_MSG_CANARIAS : NO_SHIPPING_MSG]);
      setSubmitting(false);
      return;
    }
    try {
      const res = await fetch("/api/cod", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...extra,
          variantId: variant.id,
          upgraded,
          ...(marketingConsentLabel ? { marketingConsent: hasEmail && marketingConsent } : {}),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const badKeys = Object.keys(json?.error?.fieldErrors ?? {});
        if (res.status === 400) track("invalid", badKeys.filter(isFieldName));
        const fieldErrors = badKeys.map((k) => FIELD_ERRORS[k]).filter(Boolean);
        throw fieldErrors.length ? fieldErrors : ["No se pudo enviar el pedido. Inténtalo de nuevo."];
      }
      sentRef.current = true;
      track("sent");
      router.push(`/checkout/success?order=${encodeURIComponent(json.orderNumber ?? "")}`);
    } catch (err) {
      setErrors(Array.isArray(err) ? err : ["No se pudo enviar el pedido. Revisa tu conexión e inténtalo de nuevo."]);
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50"
      onClick={close}
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cod-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-background px-5 pt-5 pb-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cod-title" className="text-xl font-medium">
              Paga al recibir
            </h2>
            <p className="mt-1 text-sm text-muted">
              {variant.label} · <span className="font-medium text-foreground">{price}</span> ·{" "}
              {shippingCents ? `envío de ${fmt(shippingCents)} incluido` : "Envío gratis"}
            </p>
            {detail ? <p className="mt-0.5 text-sm text-muted">{detail}</p> : null}
          </div>
          <button type="button" onClick={close} aria-label="Cerrar" className="-mr-1 p-1 text-2xl leading-none text-muted">
            ×
          </button>
        </div>

        {preview ? <div className="mt-4">{preview}</div> : null}

        <p className="mt-4 rounded-lg bg-[#f3ece1] px-4 py-3 text-sm leading-relaxed">
          No pagas nada ahora. Te escribimos por WhatsApp para confirmar y pagas <strong>{price}</strong> al repartidor
          cuando lo recibas.{note ? ` ${note}` : null}
        </p>

        <form
          ref={formRef}
          onSubmit={submit}
          onInvalidCapture={onInvalidField}
          onInput={(e) => {
            const input = e.target as HTMLInputElement;
            const name = input.name;
            if (isFieldName(name)) lastFieldRef.current = name;
            if (name === "email") setHasEmail(input.value.trim() !== "");
          }}
          className="mt-5 grid grid-cols-2 gap-3"
          noValidate={false}
        >
          {FIELDS.map((f) => (
            <Fragment key={f.name}>
              <label className={`${"half" in f && f.half ? "col-span-1" : "col-span-2"} block text-sm`}>
                <span className="text-muted">{f.label}</span>
                <input
                  name={f.name}
                  required={f.required}
                  autoComplete={f.autoComplete}
                  type={"type" in f ? f.type : "text"}
                  inputMode={"inputMode" in f ? f.inputMode : undefined}
                  className="mt-1 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base"
                />
              </label>
              {/* Offers by email: right under the email, only once one is typed. Unticked. */}
              {f.name === "email" && marketingConsentLabel && hasEmail ? (
                <label className="col-span-2 -mt-1 flex items-start gap-2.5 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={marketingConsent}
                    onChange={(e) => setMarketingConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 flex-shrink-0"
                  />
                  <span>{marketingConsentLabel}</span>
                </label>
              ) : null}
            </Fragment>
          ))}
          {/* Honeypot: hidden from people, bots fill it. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          {/* After the address, right above "Hacer pedido" (23 Nov 2026): at
              the top it was the first and loudest thing in the form and asked
              someone who had just picked 1 cuadro to decide again. */}
          {canUpgrade && upgrade ? (
            <div className="col-span-2">
              <UpgradeBox opened={opened} upgrade={upgrade} upgraded={upgraded} fmt={fmt} onChange={setUpgraded} />
            </div>
          ) : null}

          {errors.length ? (
            <div className="col-span-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {errors.map((m) => (
                <p key={m}>{m}</p>
              ))}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="col-span-2 mt-2 w-full rounded-full bg-accent py-4 text-sm font-medium uppercase tracking-wide text-white disabled:opacity-50"
          >
            {submitting ? "Enviando…" : `Hacer pedido • ${price}`}
          </button>
          <p className="col-span-2 text-center text-xs text-muted">
            {noCanarias ? "Envíos a la Península y Baleares." : "Envíos a la Península, Baleares y Canarias."} Al pedir
            aceptas las{" "}
            <Link href="/condiciones" className="underline underline-offset-2">
              condiciones de venta
            </Link>
            .
          </p>
          {onPayByCard ? (
            <button
              type="button"
              onClick={() => onPayByCard(variant)}
              className="col-span-2 text-center text-sm text-muted underline underline-offset-2"
            >
              Prefiero pagar ahora con tarjeta o Bizum
            </button>
          ) : null}
        </form>
      </div>
    </div>
  );
}

// One-tap switch to the bigger pack. After the switch it stays visible with a
// way back, so nobody ends up with a pack they didn't mean to order.
function UpgradeBox({
  opened,
  upgrade,
  upgraded,
  fmt,
  onChange,
}: {
  opened: ProductVariantRow;
  upgrade: ProductVariantRow;
  upgraded: boolean;
  fmt: (cents: number) => string;
  onChange: (upgraded: boolean) => void;
}) {
  const qty = qtyOf(upgrade);
  const extraQty = qty - qtyOf(opened);
  const extraCents = upgrade.price_cents - opened.price_cents;
  const perFrame = fmt(Math.round(upgrade.price_cents / qty));
  const extraText = extraQty === 1 ? "1 cuadro más" : `${extraQty} cuadros más`;

  if (upgraded) {
    return (
      <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border-2 border-[#c98b4f] bg-[#fbf0e4] px-4 py-3 text-sm">
        <p>
          <span aria-hidden>✓ </span>
          <strong>{upgrade.label}</strong> por {fmt(upgrade.price_cents)} ({perFrame} cada uno)
        </p>
        <button
          type="button"
          onClick={() => onChange(false)}
          className="shrink-0 text-xs text-muted underline underline-offset-2"
        >
          Volver a {opened.label}
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-lg border-2 border-dashed border-[#c98b4f] bg-white px-4 py-3">
      <p className="text-sm leading-relaxed">
        <span aria-hidden>🎁 </span>
        <strong>
          Llévate {qty} por {fmt(upgrade.price_cents)}
        </strong>
        : {extraText} por solo {fmt(extraCents)} ({perFrame} cada uno). Perfecto para regalar en Navidad.
      </p>
      <button
        type="button"
        onClick={() => onChange(true)}
        className="mt-2.5 w-full rounded-full border-2 border-[#c98b4f] bg-white py-2 text-sm font-medium text-[#9a6431]"
      >
        Sí, quiero {qty}
      </button>
    </div>
  );
}
