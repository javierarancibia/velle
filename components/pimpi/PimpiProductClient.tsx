"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackMetaPixelEvent } from "@/lib/metaPixel";
import {
  PIMPI_BENEFITS,
  PIMPI_BOX,
  PIMPI_BRAND,
  PIMPI_COLORS as C,
  PIMPI_FAQ,
  PIMPI_HERO,
  PIMPI_MARKETING_CONSENT_TEXT,
  PIMPI_PACK_ORDER,
  PIMPI_PACKS,
  PIMPI_RESERVATION_NOTE,
  PIMPI_SLUG,
  PIMPI_STEPS,
  type PimpiSku,
} from "@/lib/pimpi";

// Pimpi landing (17 Dec 2026): reservation without payment. No photos yet:
// the product is drawn (stars, box), marked "Imagen ilustrativa".

const display = { fontFamily: "var(--font-pimpi-display), system-ui, sans-serif" };
const eur = (cents: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(cents / 100);
const DEFAULT_SKU = PIMPI_PACK_ORDER.find((s) => PIMPI_PACKS[s].isDefault) ?? PIMPI_PACK_ORDER[0];

function Star({ size = 40, color = C.pink, className = "", style }: { size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  // Five-point star with rounded joins, like a cut patch.
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 6 L62 37 L95 38 L69 58 L78 91 L50 72 L22 91 L31 58 L5 38 L38 37 Z"
        fill={color}
        stroke={color}
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo({ color = "white", size = "text-3xl" }: { color?: string; size?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${size}`} style={{ ...display, color }}>
      Pimpi
      <Star size={18} color={C.lime} className="-mt-4" />
    </span>
  );
}

// The box, drawn: what you get, until real photos exist.
function BoxMock() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        className="relative aspect-[4/5] rounded-[2rem] p-6 shadow-[0_20px_60px_rgba(11,15,58,0.35)] overflow-hidden"
        style={{ background: C.pink }}
      >
        <Logo size="text-5xl" />
        <p className="mt-1 text-sm font-semibold uppercase tracking-wide" style={{ color: C.ink }}>
          Parches de estrella para granos
        </p>
        <div className="absolute inset-x-6 bottom-6 top-32 rounded-2xl bg-white/95 p-4 grid grid-cols-4 place-items-center gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <Star key={i} size={i % 3 === 0 ? 40 : 28} color={i % 2 ? "#FFC2DA" : "#FFD9E8"} style={{ filter: "drop-shadow(0 2px 0 rgba(255,61,139,0.45))" }} />
          ))}
        </div>
        <span
          className="absolute right-5 top-5 rotate-12 rounded-full px-3 py-1 text-xs font-bold"
          style={{ background: C.lime, color: C.ink }}
        >
          {PIMPI_BOX.stars} estrellas
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] text-white/70">Imagen ilustrativa</p>
    </div>
  );
}

function PackPicker({ selected, onSelect }: { selected: PimpiSku; onSelect: (s: PimpiSku) => void }) {
  return (
    <div className="space-y-3" role="radiogroup" aria-label="Elige tu pack">
      {PIMPI_PACK_ORDER.map((sku) => {
        const p = PIMPI_PACKS[sku];
        const on = sku === selected;
        return (
          <button
            key={sku}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onSelect(sku)}
            className="relative w-full rounded-2xl px-4 py-4 flex items-center gap-3 text-left transition-transform active:scale-[0.99]"
            style={{
              background: on ? "white" : "rgba(255,255,255,0.12)",
              color: on ? C.ink : "white",
              border: `3px solid ${on ? C.lime : "rgba(255,255,255,0.35)"}`,
            }}
          >
            {p.badge ? (
              <span
                className="absolute -top-3 right-4 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
                style={{ background: C.pink, color: "white" }}
              >
                {p.badge}
              </span>
            ) : null}
            <span
              className="w-5 h-5 rounded-full border-[3px] flex-shrink-0 flex items-center justify-center"
              style={{ borderColor: on ? C.blue : "rgba(255,255,255,0.6)" }}
            >
              {on ? <span className="w-2 h-2 rounded-full" style={{ background: C.blue }} /> : null}
            </span>
            <span className="flex-1">
              <span className="block text-lg" style={display}>
                {p.label}
              </span>
              <span className="block text-xs opacity-80">{p.boxes * PIMPI_BOX.stars} estrellas</span>
            </span>
            <span className="text-right">
              <span className="block text-xl" style={display}>
                {eur(p.priceCents)}
              </span>
              {p.boxes > 1 ? <span className="block text-[11px] opacity-80">{eur(Math.round(p.priceCents / p.boxes))} / caja</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

type FormState = "idle" | "sending" | "done";

// utm_* from the ad link, saved with the reservation (which ad brought it).
function utmFromUrl(): Record<string, string> {
  const found: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((v, k) => {
    if (k.startsWith("utm_") && k.length <= 40) found[k] = v.slice(0, 200);
  });
  return found;
}

function ReservationForm({ sku, onClose }: { sku: PimpiSku; onClose: () => void }) {
  const pack = PIMPI_PACKS[sku];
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
          productSlug: PIMPI_SLUG,
          sku,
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
        { content_name: `${PIMPI_BRAND} ${pack.label}`, content_ids: [sku], value: pack.priceCents / 100, currency: "EUR" },
        json?.id ? { eventID: `reserva-${json.id}` } : undefined
      );
      setState("done");
    } catch {
      setError("No se pudo guardar la reserva. Inténtalo de nuevo.");
      setState("idle");
    }
  }

  const input = "mt-1 w-full rounded-xl border-2 px-4 py-3 text-base outline-none focus:border-[#2340FF]";

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B0F3A]/60 p-0 sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reservar sin pagar"
        className="w-full sm:max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-6"
        style={{ color: C.ink }}
        onClick={(e) => e.stopPropagation()}
      >
        {state === "done" ? (
          <div className="text-center py-6">
            <Star size={64} className="mx-auto" />
            <h2 className="mt-4 text-3xl" style={display}>
              ¡Reservado!
            </h2>
            <p className="mt-3 leading-relaxed">
              Te escribiremos por WhatsApp cuando salga la primera tirada, con el enlace de pago y la fecha de envío. No
              tienes que hacer nada más.
            </p>
            <button type="button" onClick={onClose} className="mt-6 rounded-full px-8 py-3 font-bold text-white" style={{ background: C.blue }}>
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl" style={display}>
                  Reserva {pack.boxes > 1 ? `tus ${pack.label}` : "tu caja"}
                </h2>
                <p className="text-sm opacity-80">
                  {pack.boxes * PIMPI_BOX.stars} estrellas · {eur(pack.priceCents)} · envío gratis
                </p>
              </div>
              <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none opacity-60">
                ×
              </button>
            </div>
            <p className="mt-4 rounded-xl p-3 text-sm leading-relaxed" style={{ background: "#F0F3FF" }}>
              {PIMPI_RESERVATION_NOTE}
            </p>

            <label className="mt-4 block text-sm font-semibold">
              Nombre
              <input name="name" autoComplete="name" required className={input} style={{ borderColor: fieldErrors.name ? "#d33" : "#E3E6F5" }} />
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
                style={{ borderColor: fieldErrors.phone ? "#d33" : "#E3E6F5" }}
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
                style={{ borderColor: fieldErrors.email ? "#d33" : "#E3E6F5" }}
              />
            </label>
            {fieldErrors.email ? <p className="mt-1 text-xs text-red-600">Email no válido</p> : null}

            {email.trim() ? (
              <label className="mt-3 flex items-start gap-2 text-sm leading-snug">
                <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4" />
                <span>{PIMPI_MARKETING_CONSENT_TEXT}</span>
              </label>
            ) : null}

            {/* Honeypot: hidden from people, bots fill it. */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-5 w-full rounded-full py-4 text-lg text-white disabled:opacity-60"
              style={{ ...display, background: C.pink }}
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

export default function PimpiProductClient() {
  const [sku, setSku] = useState<PimpiSku>(DEFAULT_SKU);
  const [formOpen, setFormOpen] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [ctaVisible, setCtaVisible] = useState(true);
  const pack = PIMPI_PACKS[sku];

  useEffect(() => {
    trackMetaPixelEvent("ViewContent", {
      content_ids: [sku],
      content_name: `${PIMPI_BRAND} ${pack.label}`,
      content_type: "product",
      value: pack.priceCents / 100,
      currency: "EUR",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sku]);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCtaVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function openForm() {
    trackMetaPixelEvent("InitiateCheckout", {
      content_ids: [sku],
      content_name: `${PIMPI_BRAND} ${pack.label}`,
      content_type: "product",
      value: pack.priceCents / 100,
      currency: "EUR",
    });
    setFormOpen(true);
  }

  return (
    <div style={{ color: C.ink }}>
      {/* ─── Hero + buy box ─── */}
      <section className="relative overflow-hidden" style={{ background: C.blue }}>
        <Star size={70} color={C.pink} className="absolute -left-6 top-[58%] md:top-10 rotate-[-15deg] opacity-90" />
        <Star size={34} color={C.lime} className="absolute right-6 top-6 rotate-12" />
        <Star size={52} color="white" className="absolute right-[-12px] top-1/2 rotate-[20deg] opacity-20" />
        <Star size={28} color={C.lime} className="absolute left-1/3 bottom-6 rotate-[30deg] opacity-70" />

        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-16 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <BoxMock />
          </div>
          <div className="order-1 md:order-2 text-white">
            <Logo />
            <h1 className="mt-4 text-5xl sm:text-6xl leading-[0.95]" style={display}>
              {PIMPI_HERO.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-white/90">{PIMPI_HERO.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              {["Absorbe", "Protege", "Manos fuera", "Envío gratis"].map((t) => (
                <li key={t} className="rounded-full px-3 py-1" style={{ background: "rgba(255,255,255,0.15)" }}>
                  ★ {t}
                </li>
              ))}
            </ul>

            <div id="reservar" className="mt-7 scroll-mt-6">
              <p className="mb-3 text-sm font-semibold">Elige tu pack · precio de lanzamiento</p>
              <PackPicker selected={sku} onSelect={setSku} />
              <button
                ref={ctaRef}
                type="button"
                onClick={openForm}
                className="mt-4 w-full rounded-full py-4 text-xl transition-transform active:scale-[0.99]"
                style={{ ...display, background: C.pink, color: "white", boxShadow: `0 6px 0 ${C.ink}` }}
              >
                Reservar sin pagar · {eur(pack.priceCents)}
              </button>
              <p className="mt-3 text-center text-sm text-white/85">No pagas nada ahora · Envío gratis</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Benefits ─── */}
      <section className="py-14" style={{ background: C.paper }}>
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-4xl sm:text-5xl text-center" style={{ ...display, color: C.blue }}>
            Una estrella, cuatro trabajos
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PIMPI_BENEFITS.map((b, i) => (
              <div key={b.title} className="rounded-3xl bg-white p-6 flex gap-4 items-start" style={{ border: `3px solid ${C.ink}` }}>
                <Star size={44} color={[C.pink, C.lime, C.blue, C.pink][i]} className="flex-shrink-0" />
                <div>
                  <h3 className="text-2xl" style={display}>
                    {b.title}
                  </h3>
                  <p className="mt-1 leading-relaxed">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Manifesto ─── */}
      <section className="py-16 text-center px-5" style={{ background: C.pink }}>
        <p className="text-5xl sm:text-7xl leading-[0.95] text-white" style={display}>
          Un grano
          <br />
          no es para tanto.
        </p>
        <p className="mt-5 text-lg font-semibold" style={{ color: C.ink }}>
          Ponle una estrella y sigue con tu día.
        </p>
      </section>

      {/* ─── How to use ─── */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="text-4xl sm:text-5xl text-center" style={{ ...display, color: C.blue }}>
            Cómo se usa
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {PIMPI_STEPS.map((s, i) => (
              <li key={s} className="rounded-3xl p-6" style={{ background: C.paper }}>
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                  style={{ ...display, background: C.lime, color: C.ink }}
                >
                  {i + 1}
                </span>
                <p className="mt-4 leading-relaxed">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-sm opacity-70">
            Cada caja trae {PIMPI_BOX.stars} estrellas en {PIMPI_BOX.sizes}.
          </p>
        </div>
      </section>

      {/* ─── Second CTA ─── */}
      <section className="py-14 text-center px-5" style={{ background: C.blue }}>
        <p className="text-4xl text-white" style={display}>
          Sé de los primeros
        </p>
        <p className="mt-3 text-white/85 max-w-md mx-auto">{PIMPI_RESERVATION_NOTE}</p>
        <button
          type="button"
          onClick={openForm}
          className="mt-7 rounded-full px-10 py-4 text-xl"
          style={{ ...display, background: C.lime, color: C.ink, boxShadow: `0 6px 0 ${C.ink}` }}
        >
          Reservar {pack.label} · {eur(pack.priceCents)}
        </button>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-14" style={{ background: C.paper }}>
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-4xl sm:text-5xl text-center" style={{ ...display, color: C.blue }}>
            Preguntas
          </h2>
          <div className="mt-8 space-y-3">
            {PIMPI_FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white p-5" style={{ border: `2px solid ${C.ink}` }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg" style={display}>
                  {f.q}
                  <span className="text-2xl transition-transform group-open:rotate-45" style={{ color: C.pink }}>
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Sticky CTA (phones) ─── */}
      <div aria-hidden className="h-20 md:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 md:hidden transition-transform duration-200 ${ctaVisible ? "translate-y-full" : "translate-y-0"}`}
        style={{ background: C.ink }}
        aria-hidden={ctaVisible}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <a href="#reservar" className="flex-1 min-w-0 text-white" tabIndex={ctaVisible ? -1 : 0}>
            <span className="block truncate" style={display}>
              {pack.label} · {eur(pack.priceCents)}
            </span>
            <span className="block text-xs text-white/70 underline underline-offset-2">Cambiar pack</span>
          </a>
          <button
            type="button"
            onClick={openForm}
            tabIndex={ctaVisible ? -1 : 0}
            className="shrink-0 rounded-full px-5 py-3 text-white"
            style={{ ...display, background: C.pink }}
          >
            Reservar
          </button>
        </div>
      </div>

      {formOpen ? <ReservationForm sku={sku} onClose={() => setFormOpen(false)} /> : null}
    </div>
  );
}
