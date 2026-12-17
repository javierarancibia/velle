"use client";

import Link from "next/link";
import CodOrderForm from "@/components/CodOrderForm";
import { useEffect, useRef, useState } from "react";
import { COMPARE_AT_CENTS, HAPPY_CUSTOMERS, MEDIA, REVIEWS, SALE, SIZE_LABEL, type Review } from "@/lib/cuadroJesus";
import { formatPrice } from "@/lib/format";
import { trackMetaPixelEvent } from "@/lib/metaPixel";
import type { ProductRow, ProductVariantRow } from "@/lib/types";

interface Props {
  product: ProductRow;
  variants: ProductVariantRow[]; // ordered by price_cents ascending
  // /reyes (17 Dec 2026): the variants are the sale ones, and every
  // struck-through price is that pack's regular price (SALE.regularCents).
  sale?: boolean;
}

// Velle's WhatsApp, digits with country code (same variable the COD success
// page uses). Unset = no WhatsApp button. Added 23 Nov 2026: the page had no
// way to ask a quick question except email.
const VELLE_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || null;
const WHATSAPP_QUESTION_URL = VELLE_WHATSAPP
  ? `https://wa.me/${VELLE_WHATSAPP}?text=${encodeURIComponent("Hola, tengo una pregunta sobre el cuadro La Luz de Jesús")}`
  : null;

function WhatsAppQuestionButton() {
  if (!WHATSAPP_QUESTION_URL) return null;
  return (
    <a
      href={WHATSAPP_QUESTION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-white py-3 text-sm font-medium text-foreground"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
      </svg>
      ¿Tienes dudas? Escríbenos por WhatsApp
    </a>
  );
}

// Cropped from our own customer photos in public/web-media.
const AVATARS = [1, 2, 3, 4].map((n) => `${MEDIA}/avatar-${n}.webp`);

type GalleryItem =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster: string; alt: string };

// Order agreed with the owner on 19 Nov 2026: the real off → on footage first,
// then customer reactions, then what it does, proof, gift, reassurance, packs.
// Every frame shown reads "Salmo 73:23", like the ones customers receive.
const GALLERY_DIR = `${MEDIA}/gallery`;
const GALLERY: GalleryItem[] = [
  { type: "video", src: `${GALLERY_DIR}/encendido-real.mp4`, poster: `${GALLERY_DIR}/encendido-real.jpg`, alt: "El cuadro pasando de apagado a encendido: aparece Jesús llevando al niño de la mano" },
  { type: "video", src: `${GALLERY_DIR}/reacciones.mp4`, poster: `${GALLERY_DIR}/reacciones.jpg`, alt: "Clientas reales recibiendo el cuadro, con sus reseñas" },
  { type: "image", src: `${GALLERY_DIR}/apagada-encendida.webp`, alt: "Luz apagada y luz encendida, con regulador de brillo y tonos y conexión USB" },
  { type: "image", src: `${MEDIA}/features.webp`, alt: "Luz LED cálida, 3 tonos de color y brillo ajustable" },
  { type: "image", src: `${GALLERY_DIR}/familias.webp`, alt: "Más de 500 familias ya tienen esta luz en su hogar" },
  { type: "image", src: `${GALLERY_DIR}/regalo.webp`, alt: "Un regalo que emociona a toda la familia" },
  { type: "image", src: `${GALLERY_DIR}/tranquilidad.webp`, alt: "Paga al recibir, envío gratis, reposición si llega dañado y 14 días para devolverlo" },
  { type: "image", src: `${GALLERY_DIR}/packs.webp`, alt: "Packs de 1, 2 y 3 cuadros: paga 2 y recibe 3" },
  { type: "image", src: `${GALLERY_DIR}/mesita.webp`, alt: "El cuadro encendido en una mesita de noche" },
];

// The two resena-* clips cycle through several customers with each quote
// burned into the video itself, so they're shown as-is with no caption.
const IN_ACTION_VIDEOS = [
  "resena-daniel-paula",
  "ugc-joven",
  "ugc-abuela",
  "resena-isabel",
  "ugc-apagado",
  "ugc-pareja",
  "ambiente",
];

const MATERIALS = [
  ["Marco", "Marco de madera"],
  ["Lámina", "Ilustración retroiluminada"],
  ["Luz", "LED con 3 tonos de color"],
  ["Control", "Regulador en el cable: encendido, brillo y color"],
  ["Alimentación", "Cable USB"],
];

const FAQ = [
  {
    q: "¿Cómo funciona?",
    a: "Conecta el cable USB que viene incluido a cualquier cargador o puerto USB y pulsa el interruptor del regulador. Desde el mismo regulador puedes subir o bajar el brillo y cambiar entre los 3 tonos de luz.",
  },
  {
    q: "¿Se ve bonito con la luz apagada?",
    a: "Sí. Con la luz apagada se ve la ilustración del niño caminando; al encenderla aparece Jesús de su mano, con la cruz al fondo. Es un detalle de fe discreto para cualquier rincón de la casa.",
  },
  {
    q: "¿Qué tamaño tiene?",
    a: `Mide ${SIZE_LABEL}: ideal para la mesita de noche, una estantería o un aparador.`,
  },
  {
    q: "¿A dónde enviáis?",
    a: "Enviamos gratis a la Península, Baleares y Canarias, y llega en 24–72 h. De momento no enviamos a Ceuta ni Melilla. Recibirás un email con el seguimiento en cuanto tu pedido salga de nuestro almacén.",
  },
  {
    q: "¿Puedo pagar al recibirlo?",
    a: "Sí. Elige \"Pagar al recibir\", rellena tus datos y no pagas nada ahora. Te escribimos por WhatsApp para confirmar el pedido y pagas al repartidor cuando lo recibas. Si lo prefieres, también puedes pagar al momento con tarjeta o Bizum.",
  },
  {
    q: "¿Y si llega dañado?",
    a: "Si tu cuadro llega dañado, defectuoso o no llega, escríbenos a info@velle.es con una foto y te enviamos uno nuevo sin coste.",
  },
  {
    q: "¿Puedo devolverlo?",
    a: "Sí. Tienes 14 días desde la entrega para devolverlo si cambias de opinión. Escríbenos a info@velle.es y te indicamos cómo hacerlo.",
  },
  {
    q: "¿Cómo funcionan los packs?",
    a: "Con el pack de 2 ahorras en cada cuadro: uno para ti y otro para quien más quieres. Con el pack de 3 pagas el precio de 2 y el tercero te sale gratis.",
  },
];

// product_variants.label is "1 cuadro" / "2 cuadros" / "3 cuadros" -- the
// leading number is the quantity in that pack (one size only).
function quantityOf(v: ProductVariantRow): number {
  return parseInt(v.label, 10) || 1;
}

// Copy per pack size. The struck-through "before" price is always N x the
// single-frame price -- what the same frames really cost bought one by one.
const PACK_COPY: Record<number, { title: string; subtitle: string; badge?: string }> = {
  1: { title: "1 cuadro", subtitle: "Para ti" },
  2: { title: "2 cuadros", subtitle: "Uno para ti y otro para quien más quieres" },
  3: { title: "3 cuadros", subtitle: "Paga 2 y recibe 3 · Uno para ti y dos para regalar", badge: "Mejor precio" },
};

const price = (v: ProductVariantRow) => formatPrice(v.price_cents, v.currency, "es-ES");
const eur = (cents: number) => formatPrice(cents, "eur", "es-ES");

// Only plays while on screen -- the page has ~10 looping clips and playing
// them all at once wastes bandwidth and battery on phones.
function LazyVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    />
  );
}

// Logos in public/payments. Keep in line with the methods switched on in
// Stripe (Configuración > Pagos > Métodos de pago). Bizum's logo is public
// domain (Wikimedia Commons); the others come from Simple Icons.
// Bizum approved in Stripe live mode on 1 Dec 2026.
const PAYMENT_BADGES = [
  { file: "visa", name: "Visa", h: "h-3.5" },
  { file: "mastercard", name: "Mastercard", h: "h-5" },
  { file: "bizum", name: "Bizum", h: "h-4" },
  { file: "applepay", name: "Apple Pay", h: "h-5" },
  { file: "googlepay", name: "Google Pay", h: "h-5" },
  { file: "klarna", name: "Klarna", h: "h-3.5" },
];

function ReviewCard({ review }: { review: Review }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 180;
  return (
    <article className="snap-start flex-shrink-0 w-[72%] sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)] bg-white rounded-xl overflow-hidden flex flex-col">
      {/* Same 9:16 box for every card so the row lines up: customer clips fill
          it whole; a square photo sits centred over a blurred copy of itself. */}
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#1a1410]">
        {review.video ? (
          <LazyVideo src={review.video} poster={review.photo} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={review.photo} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-70" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={review.photo} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-contain" />
          </>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-medium">{review.name}</p>
          <span className="text-[#e0a526] text-sm tracking-wider" aria-label="5 estrellas">
            ★★★★★
          </span>
        </div>
        {review.verified ? (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-[#c98b4f]">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
              <circle cx="12" cy="12" r="11" fill="#c98b4f" />
              <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="white" strokeWidth="2.4" />
            </svg>
            Compra verificada
          </p>
        ) : null}
        <p className={`mt-3 text-sm text-muted leading-relaxed ${expanded ? "" : "line-clamp-5"}`}>
          &ldquo;{review.text}&rdquo;
        </p>
        {isLong ? (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-auto pt-4 text-sm font-medium text-[#c98b4f] hover:underline"
          >
            {expanded ? "Leer menos" : "Leer más"}
          </button>
        ) : null}
      </div>
    </article>
  );
}

function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      onClick={() => scrollByCard(dir)}
      aria-label={dir === 1 ? "Siguiente reseña" : "Reseña anterior"}
      className={`hidden sm:flex absolute top-[30%] ${dir === 1 ? "-right-4" : "-left-4"} z-10 w-9 h-9 rounded-full bg-white shadow items-center justify-center`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={dir === 1 ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
      </svg>
    </button>
  );
  return (
    <div className="relative mt-10">
      {arrow(-1)}
      <div ref={trackRef} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none]">
        {REVIEWS.map((r) => (
          <ReviewCard key={r.name} review={r} />
        ))}
      </div>
      {arrow(1)}
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-border">
      <summary className="flex items-center justify-between cursor-pointer list-none py-4 font-medium">
        {title}
        <span className="text-xl leading-none text-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-5 text-sm text-muted leading-relaxed">{children}</div>
    </details>
  );
}

export default function CuadroJesusProductClient({ product, variants, sale = false }: Props) {
  const packs = [...variants].sort((a, b) => quantityOf(a) - quantityOf(b));
  const single = packs[0];
  const bestPack = packs[packs.length - 1];
  // Opens on 1 cuadro (18 Nov 2026): with the 2-pack preselected, the first
  // price a visitor saw was 79,90 €, and every real buyer switched to 1.
  const [selectedId, setSelectedId] = useState(single.id);
  const selected = packs.find((v) => v.id === selectedId) ?? single;
  const [activeIndex, setActiveIndex] = useState(0);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Cash on delivery is the main way to buy (every past sale was COD); card
  // stays as the second option.
  const [codVariant, setCodVariant] = useState<ProductVariantRow | null>(null);
  // Phone-only sticky buy bar, shown while the main "Comprar ahora" button is
  // off screen (so the two never show at once).
  const buyButtonRef = useRef<HTMLButtonElement>(null);
  const [mainBuyVisible, setMainBuyVisible] = useState(true);

  useEffect(() => {
    const el = buyButtonRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setMainBuyVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    trackMetaPixelEvent("ViewContent", {
      content_ids: [selected.id],
      content_name: product.name,
      content_type: "product",
      value: selected.price_cents / 100,
      currency: selected.currency.toUpperCase(),
    });
    // Re-fire when the pack changes -- each pack is its own variant.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected.id]);

  async function handleBuy(variant: ProductVariantRow) {
    setSubmitting(variant.id);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          productSlug: "cuadro-jesus",
          variantId: variant.id,
          personalization: { kind: "cuadro-jesus" },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error("No se pudo iniciar el pago");
      trackMetaPixelEvent("InitiateCheckout", {
        content_ids: [variant.id],
        content_name: product.name,
        content_type: "product",
        value: variant.price_cents / 100,
        currency: variant.currency.toUpperCase(),
      });
      window.location.href = json.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo salió mal, inténtalo de nuevo");
      setSubmitting(null);
    }
  }

  function openCod(variant: ProductVariantRow) {
    trackMetaPixelEvent("InitiateCheckout", {
      content_ids: [variant.id],
      content_name: product.name,
      content_type: "product",
      value: variant.price_cents / 100,
      currency: variant.currency.toUpperCase(),
    });
    setCodVariant(variant);
  }

  const active = GALLERY[activeIndex];
  const serif = { fontFamily: "var(--font-cuadro-serif), Georgia, serif" };

  const infoAccordions = (
    <div className="border-t border-border">
      <Accordion title="Materiales">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          {MATERIALS.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="uppercase tracking-wide text-xs text-foreground pt-0.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Accordion>
      <Accordion title="Cómo funciona">
        Conecta el cable USB incluido y pulsa el interruptor: tu cuadro se ilumina con una luz cálida. Desde el
        regulador del cable puedes ajustar el brillo y elegir entre 3 tonos de color.
      </Accordion>
      <Accordion title="Envío gratis y devoluciones sin preocupaciones">
        El envío es gratis a la Península, Baleares y Canarias. Si tu cuadro llega dañado, defectuoso o no llega, te enviamos uno nuevo sin coste. Y si cambias de opinión,
        tienes 14 días desde la entrega para devolverlo.
      </Accordion>
    </div>
  );

  return (
    <div lang="es" className="w-full">
      {/* ─── Gallery + buy box ─── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 md:pt-10 pb-16 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8 md:gap-12">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#1a1410]">
            {active.type === "image" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.src} alt={active.alt} className="w-full h-full object-cover" />
            ) : (
              <video
                key={active.src}
                src={active.src}
                poster={active.poster}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {GALLERY.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={item.alt}
                className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden border-2 transition-colors"
                style={{ borderColor: i === activeIndex ? "var(--accent)" : "transparent" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.type === "image" ? item.src : item.poster}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {item.type === "video" ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="hidden md:block mt-8">{infoAccordions}</div>

          <div className="hidden md:grid mt-6 grid-cols-2 gap-3 text-sm">
            <p className="rounded-md bg-[#f3ece1] px-4 py-3 text-center">Marco de madera</p>
            <p className="rounded-md bg-[#f3ece1] px-4 py-3 text-center">Luz cálida regulable</p>
          </div>
        </div>

        <div id="comprar" className="md:sticky md:top-6 self-start scroll-mt-6">
          <div className="flex items-center gap-2.5">
            <div className="flex -space-x-2">
              {AVATARS.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" className="w-7 h-7 rounded-full border-2 border-background object-cover" />
              ))}
            </div>
            <p className="text-sm">
              <span className="font-medium">{HAPPY_CUSTOMERS}</span> clientes felices
            </p>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
            <span className="text-[#e0a526] text-base tracking-wider" aria-label="5 estrellas">
              ★★★★★
            </span>
            Lo que dicen nuestros clientes
          </p>

          <h1 className="mt-3 text-4xl sm:text-[2.75rem] leading-tight" style={serif}>
            {product.name}
          </h1>
          <p className="mt-1 text-sm uppercase tracking-[0.15em] text-muted">
            Marco de madera · Con luz LED · {SIZE_LABEL}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-lg text-muted line-through">{eur(sale ? SALE.regularCents[1] : COMPARE_AT_CENTS)}</span>
            <span className="text-2xl text-[#9b2c1f]">{price(single)}</span>
            <span className="rounded px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white bg-[#c98b4f]">
              {sale ? "Rebaja de Reyes" : "Más vendido"}
            </span>
          </div>
          {sale ? (
            <p className="mt-3 rounded-lg bg-[#fbf0e4] px-4 py-3 text-sm leading-relaxed">
              <strong>Rebaja de Reyes para nuestros clientes</strong>, hasta el {SALE.endsLabel}. Pidiendo hasta el{" "}
              {SALE.orderByLabel}, te llega antes de Reyes: un regalo con mucho significado para alguien de tu familia.
            </p>
          ) : null}

          <p className="mt-5 text-muted leading-relaxed">
            Con la luz apagada, un niño camina solo. Al encenderla, aparece Jesús llevándolo de la mano:{" "}
            <em className="text-foreground">&ldquo;Siempre estaré contigo&rdquo;</em> (Salmo 73:23). Un recordatorio,
            cada noche, de que nunca caminas solo.
          </p>

          <div className="mt-7">
            <p className="text-sm mb-3 font-medium">Elige tu pack</p>
            <div className="space-y-3" role="radiogroup">
              {packs.map((v) => {
                const qty = quantityOf(v);
                const copy = PACK_COPY[qty] ?? { title: v.label, subtitle: "" };
                const isSelected = v.id === selected.id;
                const fullPriceCents = sale ? (SALE.regularCents[qty] ?? single.price_cents * qty) : single.price_cents * qty;
                const savingCents = fullPriceCents - v.price_cents;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(v.id)}
                    className="relative w-full rounded-lg px-4 py-4 flex items-center gap-3 text-left transition-colors"
                    style={{
                      border: `${isSelected ? 2 : 1}px solid ${isSelected ? "#c98b4f" : "var(--border)"}`,
                      background: isSelected ? "#fbf0e4" : "white",
                    }}
                  >
                    {copy.badge ? (
                      <span
                        className="absolute -top-2.5 right-4 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full text-white"
                        style={{ background: qty === 2 ? "#c98b4f" : "var(--accent)" }}
                      >
                        {copy.badge}
                      </span>
                    ) : null}
                    <span
                      className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                      style={{ borderColor: isSelected ? "#c98b4f" : "var(--border)" }}
                    >
                      {isSelected ? <span className="w-2 h-2 rounded-full bg-[#c98b4f]" /> : null}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium">{copy.title}</span>
                      <span className="block text-xs text-muted mt-0.5">{copy.subtitle}</span>
                    </span>
                    <span className="text-right flex-shrink-0">
                      {savingCents > 0 ? (
                        <span className="block text-xs text-muted line-through">{eur(fullPriceCents)}</span>
                      ) : null}
                      <span className="block font-medium">{price(v)}</span>
                      {qty > 1 ? (
                        <span className="block text-[11px] text-muted">{eur(Math.round(v.price_cents / qty))} / cuadro</span>
                      ) : null}
                      {savingCents > 0 ? (
                        <span className="block text-[11px] text-[#9b2c1f]">Ahorras {eur(savingCents)}</span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          {/* Keep this only while stock really is low: a false scarcity claim is a
              banned practice under EU/Spanish consumer law. */}
          <p className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#fbeae6] px-4 py-2.5 text-sm font-medium text-[#9b2c1f]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9b2c1f] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9b2c1f]" />
            </span>
            Quedan pocas unidades
          </p>

          <button
            ref={buyButtonRef}
            type="button"
            onClick={() => openCod(selected)}
            disabled={submitting !== null}
            className="mt-3 w-full rounded-full bg-accent text-white py-4 font-medium uppercase tracking-wide text-sm disabled:opacity-50"
          >
            <span className="block">Pagar al recibir • {price(selected)}</span>
            <span className="block mt-0.5 text-[11px] font-normal normal-case tracking-normal opacity-90">
              No pagas nada ahora · Envío gratis
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleBuy(selected)}
            disabled={submitting !== null}
            className="mt-2.5 w-full rounded-full border border-foreground/30 bg-white py-3 text-sm font-medium disabled:opacity-50"
          >
            {submitting ? "Redirigiendo al pago..." : "Pagar ahora con tarjeta o Bizum"}
          </button>

          <ul aria-label="Métodos de pago" className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {PAYMENT_BADGES.map((b) => (
              <li
                key={b.file}
                className="flex h-7 w-12 items-center justify-center rounded-md border border-border bg-white px-1.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/payments/${b.file}.svg`} alt={b.name} className={`${b.h} w-full object-contain`} />
              </li>
            ))}
          </ul>

          <p className="mt-3 text-center text-xs text-muted">Envío gratis · Paga al recibir o con tarjeta o Bizum · Precio final</p>
          <p className="mt-1 text-center text-xs text-muted">
            Si no llega o llega dañado, te enviamos otro gratis · 14 días de devolución
          </p>
          <p className="mt-1 text-center text-[11px] text-muted">
            Al comprar aceptas las{" "}
            <Link href="/condiciones" className="underline underline-offset-2 hover:text-foreground">
              condiciones de venta
            </Link>
          </p>

          <WhatsAppQuestionButton />

          <div className="md:hidden mt-8">{infoAccordions}</div>
        </div>
      </section>

      {/* ─── Reviews ─── */}
      <section className="bg-[#f3ece1] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl text-center leading-snug max-w-4xl mx-auto" style={serif}>
            <span className="relative inline-block px-2">
              Más de 500 familias
              {/* Hand-drawn-style circle around the number, as in the reference. */}
              <svg
                className="absolute -inset-x-1 -inset-y-2 w-[calc(100%+0.5rem)] h-[calc(100%+1rem)] pointer-events-none"
                viewBox="0 0 200 60"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M10 32 C 12 8, 188 4, 192 28 C 196 52, 20 60, 8 36 C 4 26, 30 12, 60 9"
                  fill="none"
                  stroke="#c98b4f"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>{" "}
            protegen su hogar con <em className="whitespace-nowrap">La Luz de Jesús</em>
          </h2>
          <ReviewsCarousel />
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section className="bg-[#16110d] text-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
          <LazyVideo
            src={`${MEDIA}/gallery/encendido-real.mp4`}
            poster={`${MEDIA}/gallery/encendido-real.jpg`}
            className="w-full aspect-square object-cover rounded-lg"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">Cómo funciona</p>
            <p className="mt-3 text-3xl sm:text-4xl leading-tight" style={serif}>
              Siente <em className="text-[#f2c879]">Su presencia</em> cada noche
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              <div className="rounded-lg border border-white/15 p-5">
                <p className="font-medium">Luz apagada</p>
                <ul className="mt-3 space-y-2 text-sm text-white/75 list-disc pl-4">
                  <li>Una ilustración bonita incluso sin luz.</li>
                  <li>Un detalle de fe discreto para cualquier rincón.</li>
                </ul>
              </div>
              <div className="rounded-lg border border-[#f2c879]/40 bg-[#f2c879]/10 p-5">
                <p className="font-medium text-[#f2c879]">Luz encendida</p>
                <ul className="mt-3 space-y-2 text-sm text-white/75 list-disc pl-4">
                  <li>Aparece Jesús con una luz cálida y serena.</li>
                  <li>Perfecto para rezar o para dormir tranquilos.</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="font-medium">Tu tranquilidad es lo primero</p>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                Si tu cuadro llega dañado o no llega, te enviamos uno nuevo sin coste. Queremos que llegue a tu casa
                perfecto y radiante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── In action ─── */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl text-center" style={serif}>
            Míralo en casa
          </h2>
          <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2">
            {IN_ACTION_VIDEOS.map((name) => (
              <LazyVideo
                key={name}
                src={`${MEDIA}/${name}.mp4`}
                poster={`${MEDIA}/${name}.jpg`}
                className="snap-start flex-shrink-0 w-[70%] sm:w-[calc((100%-3rem)/4)] aspect-[3/4] object-cover rounded-lg bg-[#1a1410]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bundle banner ─── */}
      {quantityOf(bestPack) === 3 ? (
        <section className="bg-[#f7e3cf] py-14 text-center px-4">
          <p className="text-sm uppercase tracking-[0.15em]">
            <strong>Paga 2 y recibe 3</strong>
          </p>
          <p className="mt-3 text-3xl sm:text-4xl" style={serif}>
            Ilumina tus noches con la presencia de Jesús
          </p>
          <p className="mt-3 text-muted">Quédate uno y regala dos: comparte la bendición con quien más quieres.</p>
          <p className="mt-2 text-sm text-muted">Paga al recibir · Envío gratis</p>
          <button
            type="button"
            onClick={() => openCod(bestPack)}
            disabled={submitting !== null}
            className="mt-7 rounded-full bg-accent text-white px-10 py-4 font-medium uppercase tracking-wide text-sm disabled:opacity-50"
          >
            {`Pedir pack de 3 • ${price(bestPack)}`}
          </button>
        </section>
      ) : null}

      {/* ─── FAQ ─── */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl text-center" style={serif}>
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-center text-sm text-muted">
            ¿Tienes otra pregunta?{" "}
            {WHATSAPP_QUESTION_URL ? (
              <>
                <a href={WHATSAPP_QUESTION_URL} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2">
                  Escríbenos por WhatsApp
                </a>{" "}
                o a <span className="text-foreground">info@velle.es</span>.
              </>
            ) : (
              <>
                Escríbenos a <span className="text-foreground">info@velle.es</span>.
              </>
            )}
          </p>
          <div className="mt-8 border-t border-border">
            {FAQ.map((item) => (
              <Accordion key={item.q} title={item.q}>
                {item.a}
              </Accordion>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Sticky buy bar (phones) ─── */}
      {/* Room at the bottom so the bar never hides the last content. */}
      <div aria-hidden className="h-20 md:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-transform duration-200 md:hidden ${
          mainBuyVisible ? "translate-y-full" : "translate-y-0"
        }`}
        aria-hidden={mainBuyVisible}
      >
        <div className="flex items-center gap-3 px-4 py-2.5">
          <a href="#comprar" className="min-w-0 flex-1" tabIndex={mainBuyVisible ? -1 : 0}>
            <span className="block truncate text-sm font-medium text-foreground">
              {PACK_COPY[quantityOf(selected)]?.title ?? selected.label} · {price(selected)}
            </span>
            <span className="block text-xs text-muted underline underline-offset-2">Cambiar pack</span>
          </a>
          <button
            type="button"
            onClick={() => openCod(selected)}
            disabled={submitting !== null}
            tabIndex={mainBuyVisible ? -1 : 0}
            className="shrink-0 rounded-full bg-accent px-5 py-3 text-sm font-medium uppercase tracking-wide text-white disabled:opacity-50"
          >
            Pagar al recibir
          </button>
        </div>
      </div>

      {codVariant ? (
        <CodOrderForm
          variant={codVariant}
          upgrade={bestPack}
          onClose={() => setCodVariant(null)}
          onPayByCard={(v) => {
            setCodVariant(null);
            handleBuy(v);
          }}
        />
      ) : null}
    </div>
  );
}
