"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ReservationForm from "@/components/ReservationForm";
import RetratoCard from "@/components/retrato/RetratoCard";
import { trackMetaPixelEvent } from "@/lib/metaPixel";
import {
  ANGLES,
  BRAND_NAME,
  CARD_STYLES,
  HERO_BULLETS,
  DESIGNS,
  designById,
  EDITION,
  eurES,
  illustrationFor,
  INCLUDES_COMMON,
  MARKETING_CONSENT_TEXT,
  PACK_ORDER,
  PACKS,
  PREVIEW_BENEFIT,
  RESERVATION_NOTE,
  RETRATO_SLUG,
  shippingText,
  type AngleId,
  type CardStyleId,
  type DesignId,
  type RetratoSku,
} from "@/lib/retrato";

interface Photo {
  src: string;
  alt: string;
  where: string | null;
  benefit: string;
}

interface Props {
  photos: Photo[]; // solo las fotos que ya existen en /public
  angle: AngleId; // titular según el anuncio (?angulo=)
  initialDesign: DesignId | null; // diseño ya elegido (?raza=)
}

type Field = "design";
type Errors = Partial<Record<Field, string>>;

const serif = { fontFamily: "var(--font-retrato-serif), Georgia, serif" };
const C = { cream: "#f6efe3", paper: "#fbf7ef", ink: "#2b2420", red: "#b5432c", mustard: "#e0a33a", teal: "#2f5d62", line: "#e3d6c0" };

// Comprueba lo obligatorio; devuelve un mensaje por campo con problema.
function validate(s: { design: DesignId | null }): Errors {
  const e: Errors = {};
  if (!s.design) e.design = "Elige el diseño de tu perro o gato.";
  return e;
}

// Reserva sin pagar (17 dic 2026): packs y precios de lib/retrato.ts.
const packs = PACK_ORDER.map((sku) => ({ sku, priceCents: PACKS[sku].priceCents }));

export default function RetratoProductClient({ photos, angle, initialDesign }: Props) {
  const [sku, setSku] = useState<RetratoSku>(packs.find((p) => PACKS[p.sku].isDefault)?.sku ?? packs[0].sku);
  const [design, setDesign] = useState<DesignId | null>(initialDesign);
  const [submitted, setSubmitted] = useState(false);
  // Formulario de reserva abierto.
  const [formOpen, setFormOpen] = useState(false);
  const [previewStyle, setPreviewStyle] = useState<CardStyleId>("alpino");
  const [photoIndex, setPhotoIndex] = useState<number | null>(null); // null = vista previa

  const selected = packs.find((p) => p.sku === sku) ?? packs[0];
  const price = selected.priceCents;
  // Los errores solo se muestran tras el primer intento, y se actualizan
  // mientras se corrige.
  const errors: Errors = submitted ? validate({ design }) : {};

  // Diseño de la vista previa: el elegido o, hasta entonces, el primero.
  const shown = designById(design ?? DESIGNS[0].id) ?? DESIGNS[0];

  // ViewContent una vez al entrar (el pack por defecto).
  useEffect(() => {
    trackMetaPixelEvent("ViewContent", {
      content_ids: [selected.sku],
      content_name: BRAND_NAME,
      content_type: "product",
      value: price / 100,
      currency: "EUR",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Botón fijo en móvil: aparece al hacer scroll (pasada la galería) y se
  // esconde mientras el botón principal está en pantalla.
  const buyRef = useRef<HTMLButtonElement>(null);
  const [mainInView, setMainInView] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setMainInView(entry.isIntersecting));
    io.observe(el);
    const onScroll = () => setScrolled(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const mainBuyVisible = mainInView || !scrolled;

  function chooseDesign(id: DesignId) {
    setDesign(id);
    setPhotoIndex(null);
  }

  // Abre el formulario de reserva. La reserva la guarda /api/reserva; el
  // formulario cuenta un Lead en Meta.
  function handleOrder() {
    setSubmitted(true);
    if (validate({ design }).design) {
      document.getElementById("campo-design")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    trackMetaPixelEvent("InitiateCheckout", {
      content_ids: [selected.sku],
      content_name: BRAND_NAME,
      content_type: "product",
      value: (price + PACKS[selected.sku].shippingCents) / 100,
      currency: "EUR",
      num_items: 1,
    });
    setFormOpen(true);
  }

  // Lo que cuesta de más el Pack 8 frente al Pack 4, con envío. Va dentro de
  // la tarjeta del Pack 8 (16 dic 2026: el recuadro "¿Te pasas al Pack 8?"
  // ocupaba demasiado).
  const big = packs.find((p) => p.sku === "RETRATO-8");
  const small = packs.find((p) => p.sku === "RETRATO-4");
  const bigExtraCents =
    big && small
      ? big.priceCents + PACKS[big.sku].shippingCents - (small.priceCents + PACKS[small.sku].shippingCents)
      : null;
  const buttonLabel = `Reservar sin pagar · ${eurES(price)}`;
  const activePhoto = photoIndex === null ? null : photos[photoIndex];
  // Precio por tarjeta del pack más grande, para el beneficio "asequible".
  const bestPack = packs.reduce((a, b) => (PACKS[b.sku].cards > PACKS[a.sku].cards ? b : a));
  const perCard = eurES(Math.round(bestPack.priceCents / PACKS[bestPack.sku].cards));
  const benefit = (activePhoto ? activePhoto.benefit : PREVIEW_BENEFIT).replace("{porTarjeta}", perCard);
  const errorText = (f: Field) =>
    errors[f] ? (
      <p role="alert" className="mt-2 text-sm" style={{ color: C.red }}>
        {errors[f]}
      </p>
    ) : null;

  const designGroup = (petType: "perro" | "gato", heading: string) => (
    <div className="mt-3">
      <p className="text-xs uppercase tracking-[0.15em] opacity-70 mb-2">{heading}</p>
      <div className="grid grid-cols-3 gap-2">
        {DESIGNS.filter((d) => d.petType === petType).map((d) => {
          const isSel = design === d.id;
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={isSel}
              onClick={() => chooseDesign(d.id)}
              className="rounded-lg px-2 pt-3 pb-2 flex flex-col items-center gap-2 text-center"
              style={{ border: `${isSel ? 2 : 1}px solid ${isSel ? C.teal : C.line}`, background: isSel ? "#eef3f1" : "white" }}
            >
              <span className="w-[46%]" aria-hidden>
                <RetratoCard style={previewStyle} title={d.title} illustration={illustrationFor(d.id, previewStyle)} alt="" sizes="60px" />
              </span>
              <span className="text-sm leading-tight">{d.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div lang="es" className="w-full" style={{ background: C.cream, color: C.ink }}>
      {/* ─── Galería + configurador ─── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 md:pt-10 pb-14 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-7 md:gap-12">
        <div className="md:sticky md:top-6 self-start">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl" style={{ background: C.paper }}>
            {activePhoto ? (
              <Image src={activePhoto.src} alt={activePhoto.alt} fill priority sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center px-8 pb-6 pt-20">
                <div className="w-[56%] max-w-[300px] -rotate-2">
                  <RetratoCard
                    style={previewStyle}
                    title={shown.title}
                    illustration={illustrationFor(shown.id, previewStyle)}
                    alt={`Ilustración vintage de ${shown.label.toLowerCase()}`}
                    priority
                    sizes="(max-width: 768px) 56vw, 300px"
                  />
                </div>
              </div>
            )}
            {/* Beneficio de la imagen: caja blanca arriba, como el texto sobre los vídeos. */}
            <p
              key={benefit}
              className="absolute top-3 left-1/2 -translate-x-1/2 w-[86%] text-center text-[15px] sm:text-lg leading-snug px-3 py-1.5 rounded-md shadow-sm"
              style={{ background: "rgba(255,255,255,0.93)", color: C.ink, fontWeight: 600 }}
            >
              {benefit}
            </p>
            <span className="absolute bottom-2 right-3 text-[11px] opacity-60">Imagen ilustrativa</span>
          </div>

          {/* Miniaturas: los 4 personajes del diseño elegido y las fotos. */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {CARD_STYLES.map((s) => {
              const active = photoIndex === null && previewStyle === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setPreviewStyle(s.id);
                    setPhotoIndex(null);
                  }}
                  aria-label={`Ver personaje ${s.label}`}
                  className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-md border-2 flex items-center justify-center"
                  style={{ borderColor: active ? C.teal : "transparent", background: C.paper }}
                >
                  <div className="w-[52%]">
                    <RetratoCard style={s.id} title={shown.title} illustration={illustrationFor(shown.id, s.id)} alt="" sizes="48px" />
                  </div>
                </button>
              );
            })}
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhotoIndex(i)}
                aria-label={p.alt}
                className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-md overflow-hidden border-2"
                style={{ borderColor: photoIndex === i ? C.teal : "transparent" }}
              >
                <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs opacity-70">
            {shown.label} · {CARD_STYLES.find((s) => s.id === previewStyle)?.label}. Tu pack trae los 4 personajes.
          </p>
        </div>

        <div id="reservar" className="scroll-mt-6">
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: C.red }}>
            Primera edición · Reserva sin pagar
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl leading-[1.05]" style={{ ...serif, fontWeight: 600 }}>
            {BRAND_NAME}
          </h1>
          <p className="mt-3 text-xl sm:text-2xl leading-snug" style={{ ...serif, color: C.teal }}>
            {ANGLES[angle].tagline}
          </p>
          <p className="mt-3 leading-relaxed opacity-85">{ANGLES[angle].intro}</p>
          <ul className="mt-4 space-y-2">
            {HERO_BULLETS.map((b) => (
              <li key={b} className="flex gap-2.5 leading-snug">
                <span aria-hidden className="mt-0.5 font-bold" style={{ color: C.teal }}>
                  ✓
                </span>
                <span>{b.replace("{porTarjeta}", perCard)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl" style={serif}>
              {eurES(price)}
            </span>
            <span className="text-sm opacity-70">
              Precio final · {PACKS[sku].shippingCents === 0 ? "Envío gratis" : `+ ${eurES(PACKS[sku].shippingCents)} de envío`}
            </span>
          </p>

          {/* Pack */}
          <fieldset className="mt-6">
            <legend className="text-sm font-medium mb-3">1. Elige tu pack</legend>
            <div className="space-y-3" role="radiogroup">
              {packs.map(({ sku: s, priceCents }) => {
                const pack = PACKS[s];
                const isSel = s === sku;
                // El pack con insignia (Pack 8) resalta aunque no esté elegido.
                const featured = Boolean(pack.badge);
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={isSel}
                    onClick={() => setSku(s)}
                    className="relative w-full rounded-lg px-4 py-4 flex items-center gap-3 text-left"
                    style={{
                      border: `${isSel || featured ? 2 : 1}px solid ${isSel ? C.teal : featured ? C.mustard : C.line}`,
                      background: isSel ? "#eef3f1" : featured ? "#fbf3e2" : "white",
                    }}
                  >
                    {pack.badge ? (
                      <span className="absolute -top-2.5 right-4 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide text-white" style={{ background: C.red }}>
                        {pack.badge}
                      </span>
                    ) : null}
                    <span className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: isSel ? C.teal : C.line }}>
                      {isSel ? <span className="w-2 h-2 rounded-full" style={{ background: C.teal }} /> : null}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium">{pack.label}</span>
                      <span className="block text-xs opacity-70 mt-0.5">
                        {pack.cards} tarjetas · {pack.styles}
                      </span>
                      <span className="block text-xs mt-1" style={{ color: featured ? C.teal : undefined, fontWeight: featured ? 600 : undefined, opacity: featured ? 1 : 0.7 }}>
                        {pack.perk}
                      </span>
                      {featured && bigExtraCents !== null && bigExtraCents > 0 ? (
                        <span className="block text-xs mt-1 font-semibold" style={{ color: C.red }}>
                          El doble de tarjetas por solo {eurES(bigExtraCents)} más
                        </span>
                      ) : null}
                    </span>
                    <span className="text-right flex-shrink-0">
                      <span className="block font-medium">{eurES(priceCents)}</span>
                      <span className="block text-xs opacity-70">{eurES(Math.round(priceCents / pack.cards))} por tarjeta</span>
                      <span className="block text-xs mt-0.5" style={{ color: pack.shippingCents === 0 ? C.teal : undefined, opacity: pack.shippingCents === 0 ? 1 : 0.7, fontWeight: pack.shippingCents === 0 ? 600 : undefined }}>
                        {shippingText(s)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Diseño */}
          <fieldset id="campo-design" className="mt-7">
            <legend className="text-sm font-medium">2. Elige el diseño</legend>
            {designGroup("perro", "Perros")}
            {designGroup("gato", "Gatos")}
            {errorText("design")}
          </fieldset>

          <p className="mt-6 text-sm opacity-80">
            Aroma: <strong>{EDITION.scent}</strong>
          </p>

          {/* Qué pasa al reservar, a la vista antes de hacerlo. */}
          <div className="mt-5 rounded-lg px-4 py-3 text-sm leading-relaxed" style={{ background: "#efe3cc" }}>
            <strong>Primera edición</strong> · {RESERVATION_NOTE}
          </div>

          <button
            ref={buyRef}
            type="button"
            onClick={handleOrder}
            className="mt-5 w-full rounded-full py-4 text-base font-medium text-white"
            style={{ background: C.red }}
          >
            {buttonLabel}
          </button>
          <p className="mt-3 text-center text-xs opacity-70">Solo tu nombre y tu WhatsApp · Sin pagar nada ahora · Envío gratis</p>
        </div>
      </section>

      <Sections photos={photos} />

      {/* Botón fijo en móvil */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t px-4 py-3 transition-transform ${mainBuyVisible ? "translate-y-full" : "translate-y-0"}`}
        style={{ background: C.paper, borderColor: C.line }}
        aria-hidden={mainBuyVisible}
      >
        <button
          type="button"
          tabIndex={mainBuyVisible ? -1 : 0}
          onClick={handleOrder}
          className="w-full rounded-full py-3.5 font-medium text-white"
          style={{ background: C.red }}
        >
          {buttonLabel}
        </button>
      </div>

      {formOpen && design ? (
        <ReservationForm
          productSlug={RETRATO_SLUG}
          sku={selected.sku}
          details={{ design }}
          title={`Reserva tu ${PACKS[selected.sku].label}`}
          subtitle={`${PACKS[selected.sku].cards} tarjetas · ${eurES(price)} · ${shippingText(selected.sku).toLowerCase()}`}
          note={RESERVATION_NOTE}
          consentText={MARKETING_CONSENT_TEXT}
          pixelName={`${BRAND_NAME} ${PACKS[selected.sku].label}`}
          valueCents={price}
          theme={{ ink: C.ink, accent: C.red, soft: "#efe3cc", overlay: "rgba(43,36,32,0.55)", focus: C.teal, heading: { ...serif, fontWeight: 600 } }}
          preview={<PackPreview design={design} sku={selected.sku} />}
          doneText={`Te escribiremos por WhatsApp cuando salga la primera edición (prevista a partir del ${EDITION.shipFromShort}), con el enlace de pago. No tienes que hacer nada más.`}
          onClose={() => setFormOpen(false)}
        />
      ) : null}
    </div>
  );
}

// Las 4 tarjetas del diseño elegido, arriba del formulario de pedido, para
// que se vea qué llega (16 dic 2026).
function PackPreview({ design, sku }: { design: DesignId; sku: RetratoSku }) {
  const d = designById(design) ?? DESIGNS[0];
  const pack = PACKS[sku];
  // Pack 8 = el mismo juego de 4 personajes, dos veces.
  const sets = Math.max(1, Math.round(pack.cards / CARD_STYLES.length));
  return (
    <div className="relative rounded-lg px-3 pt-4 pb-3" style={{ background: C.cream }}>
      {sets > 1 ? (
        <span
          className="absolute -top-2.5 right-3 z-10 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
          style={{ background: C.red }}
        >
          × {sets}
        </span>
      ) : null}
      <div className="grid grid-cols-4 gap-2.5 px-1">
        {CARD_STYLES.map((s, i) => (
          <RetratoCard
            key={s.id}
            style={s.id}
            title={d.title}
            illustration={illustrationFor(d.id, s.id)}
            alt={`${d.label}, ${s.label}`}
            sizes="90px"
            className={i % 2 ? "rotate-2" : "-rotate-2"}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-sm" style={{ color: C.ink }}>
        Tu pack: <strong>{d.label}</strong> ·{" "}
        {sets > 1 ? `${pack.cards} tarjetas: estas 4, ${sets} veces` : `${pack.cards} tarjetas, una de cada personaje`}
      </p>
    </div>
  );
}

// ─── Secciones bajo el configurador ─────────────────────────

const FAQ: { q: string; a: string }[] = [
  {
    q: "¿Cómo funciona la reserva?",
    a: RESERVATION_NOTE,
  },
  {
    q: "¿Cuándo lo recibo?",
    a: `La primera edición sale a partir del ${EDITION.shipFrom}. Cuando pagas, te la enviamos por correo en un sobre. Si hubiera cualquier retraso, te avisamos por WhatsApp.`,
  },
  {
    q: "¿Cómo se paga?",
    a: "Al reservar no pagas nada. Cuando salga la primera edición te mandamos por WhatsApp un enlace de pago seguro, y te la enviamos en cuanto pagas.",
  },
  {
    q: "¿Cuánto dura el aroma?",
    a: "Cada tarjeta perfuma aproximadamente una semana. Depende del calor y la ventilación: en un coche al sol dura menos. Si usas una tarjeta cada vez, el Pack 8 te da unas 8 semanas de aroma.",
  },
  {
    q: "¿Elimina los olores?",
    a: "No. Es un ambientador: perfuma el espacio con un aroma suave a algodón limpio, pero no elimina olores.",
  },
  {
    q: "¿Y si cambio de idea?",
    a: "No pasa nada: una reserva no te compromete a nada. Si ya no te interesa, no pagues el enlace o escríbenos por WhatsApp o a info@velle.es y la borramos.",
  },
  {
    q: "¿Se puede devolver?",
    a: "Sí. Tienes 14 días desde que lo recibes para devolverlo sin dar explicaciones: escríbenos a info@velle.es y te decimos cómo. Y si una tarjeta llega dañada, te la reponemos gratis.",
  },
  {
    q: "¿Y si tengo alergias o sensibilidad a los perfumes?",
    a: "Escríbenos antes de pedir y te contamos la composición de la fragancia. Mantén las tarjetas fuera del alcance de niños y mascotas, que no toquen plásticos ni tapicerías, y en el coche cuélgala donde no te quite visibilidad.",
  },
  {
    q: "¿Puedo colgarlas si tengo perro o gato en casa?",
    a: "Cuélgalas fuera de su alcance, donde no puedan morderlas ni lamerlas, como cualquier ambientador. Si tu mascota es sensible a los olores, escríbenos a info@velle.es y te contamos la composición de la fragancia.",
  },
  {
    q: "¿Llevan el nombre de mi mascota?",
    a: "No. Son diseños ya preparados, uno por raza (o color, en los gatos), con 4 personajes de estilo antiguo: El Alpino, Tarde de invierno, El Capitán y Boina y café.",
  },
  {
    q: "Mi raza no está",
    a: "En esta primera edición empezamos con las razas más populares. Escríbenos qué raza tienes: las próximas ediciones las elegimos según lo que nos pidáis.",
  },
];

function Sections({ photos }: { photos: Photo[] }) {
  const photoFor = (where: string) => photos.find((p) => p.where === where);
  const giftPhoto = photos.find((p) => p.src.endsWith("/regalo.webp"));
  const h2 = "text-3xl sm:text-4xl leading-tight";

  return (
    <div className="pb-24 md:pb-16">
      {/* Cómo funciona */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <h2 className={`${h2} text-center`} style={serif}>
          Cómo funciona
        </h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            ["Reservas", "Eliges el diseño de tu raza de perro o de tu gato y el pack, y dejas tu WhatsApp. Sin pagar nada."],
            ["Lo recibes", "Cuando sale la primera edición te mandamos el enlace de pago, y te llega por correo en un sobre."],
            ["Lo cuelgas", "En el coche, el armario o la entrada. Cuando una tarjeta se apaga, cuelgas la siguiente."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-xl bg-white/70 p-6 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full text-white" style={{ background: C.teal, ...serif }}>
                {i + 1}
              </span>
              <p className="mt-3 font-medium">{t}</p>
              <p className="mt-1 text-sm opacity-80 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Dónde colgarlo */}
      <section className="py-12" style={{ background: C.paper }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className={`${h2} text-center`} style={serif}>
            Dónde colgarlo
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["coche", "En el coche", "Del retrovisor o del reposacabezas, donde no te quite visibilidad. Algodón limpio también después de llevar al perro al campo."],
              ["armario", "En el armario", "En la barra, entre la ropa, para que huela a limpio."],
              ["recibidor", "En el recibidor", "En el perchero de la entrada: lo primero que ves al llegar."],
            ].map(([key, t, d]) => {
              const p = photoFor(key);
              return (
                <div key={key} className="overflow-hidden rounded-xl bg-white">
                  <div className="relative aspect-[4/3]" style={{ background: "#efe3cc" }}>
                    {p ? <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 320px" className="object-cover" /> : null}
                    {p ? <span className="absolute bottom-1.5 right-2 text-[10px] text-white/90 drop-shadow">Imagen ilustrativa</span> : null}
                  </div>
                  <div className="p-4">
                    <p className="font-medium">{t}</p>
                    <p className="mt-1 text-sm opacity-80">{d}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Para regalar */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12 grid gap-8 sm:grid-cols-2 items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl" style={{ background: "#efe3cc" }}>
          {giftPhoto ? (
            <>
              <Image src={giftPhoto.src} alt={giftPhoto.alt} fill sizes="(max-width: 640px) 100vw, 480px" className="object-cover" />
              <span className="absolute bottom-1.5 right-2 text-[10px] text-white/90 drop-shadow">Imagen ilustrativa</span>
            </>
          ) : null}
        </div>
        <div>
          <h2 className={h2} style={serif}>
            Un regalo que no se parece a los demás
          </h2>
          <p className="mt-4 leading-relaxed opacity-85">
            Regalar un ambientador «por el olor del perro» puede sentar mal. Regalar su raza retratada como un personaje
            de época, no: el aroma a algodón limpio viene de regalo.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>✓ Llega en un sobre, listo para regalar</li>
            <li>✓ 4 personajes de su raza: uno nuevo cada semana</li>
            <li>✓ Envío gratis</li>
          </ul>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <h2 className={`${h2} text-center`} style={serif}>
          Qué incluye
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PACK_ORDER.map((s) => {
            const pack = PACKS[s];
            return (
              <div key={s} className="rounded-xl bg-white p-6" style={{ border: `1px solid ${C.line}` }}>
                <p className="text-xl" style={serif}>
                  Pack {pack.cards}{" "}
                  {pack.badge ? (
                    <span className="ml-2 align-middle rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide text-white" style={{ background: C.red, fontFamily: "inherit" }}>
                      {pack.badge}
                    </span>
                  ) : null}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>
                    ✓ {pack.cards} tarjetas aromáticas, {pack.styles}
                  </li>
                  {INCLUDES_COMMON.map((x) => (
                    <li key={x}>✓ {x}</li>
                  ))}
                  <li>✓ Unas {pack.cards} semanas de aroma, usando una tarjeta cada vez</li>
                  <li>✓ {shippingText(s)}</li>
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <h2 className={`${h2} text-center`} style={serif}>
          Preguntas frecuentes
        </h2>
        <div className="mt-6 divide-y" style={{ borderColor: C.line }}>
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4" style={{ borderColor: C.line }}>
              <summary className="flex list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-xl transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed opacity-85">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Envío */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-4">
        <div className="rounded-xl bg-white p-6 text-sm leading-relaxed" style={{ border: `1px solid ${C.line}` }}>
          <p className="text-xl" style={serif}>
            Información de envío
          </p>
          <ul className="mt-3 space-y-1.5">
            <li>
              ✓ Envío gratis a España peninsular y Baleares.
            </li>
            <li>✓ Por correo, en un sobre.</li>
            <li>✓ Primera edición prevista a partir del {EDITION.shipFrom}.</li>
            <li>✗ De momento no enviamos a Canarias, Ceuta ni Melilla.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
