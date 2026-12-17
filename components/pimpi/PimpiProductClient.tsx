"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ReservationForm from "@/components/ReservationForm";
import { BrandText, Logo, Star } from "@/components/pimpi/PimpiLogo";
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
  PIMPI_PADS,
  pimpiContents,
  PIMPI_RESERVATION_NOTE,
  PIMPI_SLUG,
  PIMPI_STEPS,
  type PimpiSku,
} from "@/lib/pimpi";

// Pimpi landing (17 Dec 2026): reservation without payment. AI photos; since
// 17 Dec (owner) without the "Imagen ilustrativa" label.

const display = { fontFamily: "var(--font-pimpi-display), system-ui, sans-serif" };
const eur = (cents: number) =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(cents / 100);
const DEFAULT_SKU = PIMPI_PACK_ORDER.find((s) => PIMPI_PACKS[s].isDefault) ?? PIMPI_PACK_ORDER[0];

// Model photos are the owner's (17 Dec 2026; the first one with its stars
// recoloured to our pink, Starface's are yellow); product photos (kit, box,
// hand) are AI-generated with scripts/pimpi/fal-pimpi.mjs. Each one carries a
// short benefit on top and facts below (17 Dec, the owner: explain it from
// the first photo). Same copy rules: absorbs, protects, hands off; never
// cures or treats acne.
const PHOTOS: { src: string; alt: string; say: string; chips: string[] }[] = [
  {
    src: "/pimpi/hero.webp",
    alt: "Chica con sombrero rosa y gafas de sol con dos estrellas rosas en la cara",
    say: "Absorbe, protege y evita que lo toques",
    chips: [...PIMPI_BOX.ingredients],
  },
  {
    src: "/pimpi/kit.webp",
    alt: "Kit Pimpi: caja rosa de estrellas y bolsa de discos limpiadores",
    say: "El Kit: limpia la piel y ponle una estrella",
    chips: [`${PIMPI_PACKS["PIMPI-KIT"].boxes * PIMPI_BOX.stars} estrellas`, PIMPI_PADS.label, "Envío gratis"],
  },
  {
    src: "/pimpi/chico.webp",
    alt: "Chico riendo con los ojos cerrados y camisa estampada, con tres estrellas rosas en la cara",
    say: "Un grano no es para tanto",
    chips: ["Absorbe", "Protege", "Manos fuera"],
  },
  {
    src: "/pimpi/caja.webp",
    alt: "Caja rosa de Pimpi junto a una lámina de estrellas rosas",
    say: `${PIMPI_BOX.stars} estrellas en cada caja`,
    chips: ["Hidrocoloide", "Sin perfume", "Para todo tipo de piel"],
  },
  {
    src: "/pimpi/chicle.webp",
    alt: "Chica con pelo corto, gafas blancas de gato y un globo de chicle, con estrellas rosas en la frente y la mejilla",
    say: "Póntela y sigue con tu día",
    chips: ["Fina", "Se queda puesta", "Sin perfume"],
  },
  {
    src: "/pimpi/barcelona.webp",
    alt: "Chico sonriendo en una calle con terrazas, con estrellas rosas en la frente y la cara",
    say: "De día, a la vista, sin esconderte",
    chips: ["De día", "Toda la noche"],
  },
  {
    src: "/pimpi/esponja.webp",
    alt: "Chica guiñando un ojo con un disco limpiador en la mejilla y estrellas rosas en la cara",
    say: "Limpia, seca y ponle una estrella",
    chips: ["Discos limpiadores en el Kit", "Piel limpia: se pega mejor"],
  },
  {
    src: "/pimpi/mano.webp",
    alt: "Mano con uñas verde lima despegando una estrella de la lámina",
    say: "Despegas, pegas y listo",
    chips: ["1 · Limpia y seca", "2 · Pega la estrella", "3 · Cámbiala cuando esté blanca"],
  },
];

function Gallery() {
  const [i, setI] = useState(0);
  const photo = PHOTOS[i];
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_20px_60px_rgba(11,15,58,0.35)]" style={{ border: `4px solid ${C.ink}` }}>
        <Image src={photo.src} alt={photo.alt} fill priority={i === 0} sizes="(max-width: 768px) 92vw, 448px" className="object-cover" />
        {/* Benefit on top */}
        <p
          key={photo.say}
          className="absolute top-3 left-1/2 -translate-x-1/2 -rotate-1 w-[88%] rounded-2xl bg-white px-3 py-2 text-center text-lg sm:text-xl leading-tight"
          style={{ ...display, color: C.ink, boxShadow: `4px 4px 0 ${C.ink}` }}
        >
          {photo.say}
        </p>
        {/* Facts below, on a dark fade so they read on any photo */}
        <div className="absolute inset-x-0 bottom-0 px-3 pb-3 pt-10" style={{ background: `linear-gradient(to top, ${C.ink}cc, transparent)` }}>
          <ul className="flex flex-wrap gap-1.5">
            {photo.chips.map((c, k) => (
              <li
                key={c}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs sm:text-[13px] font-bold"
                style={{ background: k === 0 ? C.lime : "white", color: C.ink }}
              >
                <Star size={11} color={C.pink} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-3 flex gap-1.5 sm:gap-2 justify-start sm:justify-center overflow-x-auto pb-1 [scrollbar-width:none]">
        {PHOTOS.map((p, j) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setI(j)}
            aria-label={p.alt}
            className="relative h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 overflow-hidden rounded-xl"
            style={{ border: `3px solid ${j === i ? C.lime : "rgba(255,255,255,0.35)"}` }}
          >
            <Image src={p.src} alt="" fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>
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
                <BrandText text={p.label} color={on ? C.blue : "white"} />
              </span>
              <span className="block text-xs opacity-80">{pimpiContents(sku)}</span>
              {p.pads ? (
                <span className="block text-xs font-bold mt-0.5" style={{ color: on ? C.pink : C.lime }}>
                  Los discos, por solo {eur(p.priceCents - PIMPI_PACKS["PIMPI-3"].priceCents)} más
                </span>
              ) : null}
            </span>
            <span className="text-right">
              <span className="block text-xl" style={display}>
                {eur(p.priceCents)}
              </span>
              {p.boxes > 1 && !p.pads ? <span className="block text-[11px] opacity-80">{eur(Math.round(p.priceCents / p.boxes))} / caja</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PimpiReservation({ sku, onClose }: { sku: PimpiSku; onClose: () => void }) {
  const pack = PIMPI_PACKS[sku];
  return (
    <ReservationForm
      productSlug={PIMPI_SLUG}
      sku={sku}
      title={<BrandText text={pack.pads ? `Reserva tu ${pack.label}` : `Reserva ${pack.boxes > 1 ? `tus ${pack.label}` : "tu caja"}`} color={C.blue} />}
      subtitle={`${pimpiContents(sku)} · ${eur(pack.priceCents)} · envío gratis`}
      note={PIMPI_RESERVATION_NOTE}
      consentText={PIMPI_MARKETING_CONSENT_TEXT}
      pixelName={`${PIMPI_BRAND} ${pack.label}`}
      valueCents={pack.priceCents}
      theme={{ ink: C.ink, accent: C.pink, soft: "#F0F3FF", overlay: "rgba(11,15,58,0.6)", focus: C.blue, heading: display }}
      doneIcon={<Star size={64} className="mx-auto" />}
      doneText="Te escribiremos por WhatsApp cuando salga la primera tirada, con el enlace de pago y la fecha de envío. No tienes que hacer nada más."
      onClose={onClose}
    />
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
        <Star size={70} color={C.pink} className="hidden md:block absolute -left-6 top-10 rotate-[-15deg] opacity-90" />
        <Star size={34} color={C.lime} className="absolute right-6 top-6 rotate-12" />
        <Star size={52} color="white" className="absolute right-[-12px] top-1/2 rotate-[20deg] opacity-20" />
        <Star size={28} color={C.lime} className="hidden md:block absolute left-1/3 bottom-6 rotate-[30deg] opacity-70" />

        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-16 grid gap-10 grid-cols-[minmax(0,1fr)] md:grid-cols-2 md:items-center">
          <div className="md:order-1">
            {/* On mobile the logo goes first: there is no site header here. */}
            <div className="md:hidden mb-6 text-center">
              <Logo size="text-5xl" />
            </div>
            <Gallery />
          </div>
          <div className="md:order-2 text-white">
            <span className="hidden md:inline-block">
              <Logo size="text-8xl" />
            </span>
            <h1 className="md:mt-5 text-5xl sm:text-6xl leading-[0.95]" style={display}>
              {PIMPI_HERO.title}
            </h1>
            <ul className="mt-5 space-y-2.5">
              {PIMPI_HERO.bullets.map((t, k) => (
                <li key={t} className="flex items-start gap-3 text-lg font-semibold leading-snug">
                  <Star size={24} color={[C.pink, C.lime, "white", C.pink][k % 4]} className="flex-shrink-0 mt-0.5" style={{ transform: `rotate(${[-12, 8, -6, 14][k % 4]}deg)` }} />
                  {t}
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

      {/* ─── The kit ─── */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-5xl px-5 grid gap-8 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rotate-[2deg]" style={{ border: `4px solid ${C.ink}` }}>
            <Image src="/pimpi/esponja.webp" alt="Chica con un disco limpiador en la mejilla y estrellas rosas en la cara" fill sizes="(max-width: 768px) 92vw, 480px" className="object-cover" />
          </div>
          <div>
            <p className="flex items-end gap-2.5" aria-label="El Kit Pimpi">
              <span aria-hidden className="text-3xl leading-none pb-1" style={{ ...display, color: C.pink }}>
                El Kit
              </span>
              <Logo size="text-5xl" color={C.blue} />
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl leading-[0.95]" style={{ ...display, color: C.blue }}>
              Limpia. Seca. Estrella.
            </h2>
            <p className="mt-4 leading-relaxed">
              Con piel limpia y seca, la estrella se pega mejor y aguanta más. Por eso el Kit trae, además de las 3 cajas,{" "}
              {PIMPI_PADS.count} discos limpiadores con cúrcuma y vitamina C.
            </p>
            <ul className="mt-4 space-y-1.5 font-semibold">
              <li>★ {pimpiContents("PIMPI-KIT")}</li>
              <li>★ Los discos, por solo {eur(PIMPI_PACKS["PIMPI-KIT"].priceCents - PIMPI_PACKS["PIMPI-3"].priceCents)} más que las 3 cajas</li>
              <li>★ Todo en un sobre, con envío gratis</li>
            </ul>
            <button
              type="button"
              onClick={() => {
                setSku("PIMPI-KIT");
                document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="mt-6 rounded-full px-8 py-4 text-xl text-white"
              style={{ ...display, background: C.pink, boxShadow: `0 6px 0 ${C.ink}` }}
            >
              Quiero el Kit · {eur(PIMPI_PACKS["PIMPI-KIT"].priceCents)}
            </button>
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
        <div className="relative mx-auto mt-9 aspect-[4/5] max-w-sm overflow-hidden rounded-[2rem] rotate-[-2deg]" style={{ border: `4px solid ${C.ink}` }}>
          <Image src="/pimpi/barcelona.webp" alt="Chico sonriendo en la calle con estrellas rosas en la cara" fill sizes="384px" className="object-cover" />
        </div>
      </section>

      {/* ─── How to use ─── */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="text-4xl sm:text-5xl text-center" style={{ ...display, color: C.blue }}>
            Cómo se usa
          </h2>
          <div className="relative mx-auto mt-8 aspect-[4/3] max-w-md overflow-hidden rounded-[2rem]">
            <Image src="/pimpi/mano.webp" alt="Mano despegando una estrella rosa de la lámina" fill sizes="448px" className="object-cover" />
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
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
            Cada caja trae {PIMPI_BOX.stars} estrellas de hidrocoloide con ácido salicílico, aceite de árbol de té y centella asiática. Sin perfume.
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
          Reservar <BrandText text={pack.label} color={C.blue} stars={[C.pink, "white"]} /> · {eur(pack.priceCents)}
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
              <BrandText text={pack.label} /> · {eur(pack.priceCents)}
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

      {formOpen ? <PimpiReservation sku={sku} onClose={() => setFormOpen(false)} /> : null}
    </div>
  );
}
