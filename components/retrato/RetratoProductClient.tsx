"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import RetratoCard from "@/components/retrato/RetratoCard";
import { trackMetaPixelEvent } from "@/lib/metaPixel";
import {
  CARD_STYLES,
  CAT_COLORS,
  DOG_BREEDS,
  eurES,
  illustrationFor,
  INCLUDES_COMMON,
  OTHER_BREED_ID,
  PACKS,
  PET_NAME_MAX,
  PET_NAME_PATTERN,
  PREORDER,
  subjectId,
  type CardStyleId,
  type PetType,
  type RetratoSku,
} from "@/lib/retrato";
import type { ProductRow, ProductVariantRow } from "@/lib/types";

interface Photo {
  src: string;
  alt: string;
  where: string | null;
}

interface Props {
  product: ProductRow;
  variants: ProductVariantRow[]; // las dos variantes con sku RETRATO-8 / RETRATO-4
  photos: Photo[]; // solo las fotos que ya existen en /public
}

type Field = "petType" | "breed" | "color" | "description" | "petName" | "preorder";
type Errors = Partial<Record<Field, string>>;

const serif = { fontFamily: "var(--font-retrato-serif), Georgia, serif" };
const C = { cream: "#f6efe3", paper: "#fbf7ef", ink: "#2b2420", red: "#b5432c", mustard: "#e0a33a", teal: "#2f5d62", line: "#e3d6c0" };

// Comprueba lo obligatorio; devuelve un mensaje por campo con problema.
function validate(s: {
  petType: PetType | null;
  breed: string | null;
  color: string | null;
  description: string;
  petName: string;
  preorder: boolean;
}): Errors {
  const e: Errors = {};
  if (!s.petType) e.petType = "Elige si es perro o gato.";
  if (s.petType === "perro" && !s.breed) e.breed = "Elige la raza de tu perro.";
  if (s.petType === "gato" && !s.color) e.color = "Elige el color de tu gato.";
  if (s.petType === "perro" && s.breed === OTHER_BREED_ID && s.description.trim().length < 3)
    e.description = "Cuéntanos cómo es tu perro: raza, color y tamaño.";
  const name = s.petName.trim();
  if (!name) e.petName = "Escribe el nombre de tu mascota.";
  else if (!PET_NAME_PATTERN.test(name)) e.petName = "Usa solo letras, números y espacios (sin emojis).";
  else if (name.length > PET_NAME_MAX) e.petName = `Máximo ${PET_NAME_MAX} caracteres.`;
  if (!s.preorder) e.preorder = "Marca la casilla para confirmar que entiendes que es una preventa.";
  return e;
}

const FIELD_ORDER: Field[] = ["petType", "breed", "color", "description", "petName", "preorder"];

export default function RetratoProductClient({ product, variants, photos }: Props) {
  const bySku = (sku: RetratoSku) => variants.find((v) => v.sku === sku);
  const packs = (["RETRATO-8", "RETRATO-4"] as RetratoSku[])
    .map((sku) => ({ sku, variant: bySku(sku) }))
    .filter((p): p is { sku: RetratoSku; variant: ProductVariantRow } => Boolean(p.variant));

  const [sku, setSku] = useState<RetratoSku>(packs.find((p) => PACKS[p.sku].isDefault)?.sku ?? packs[0].sku);
  const [petType, setPetType] = useState<PetType | null>(null);
  const [breed, setBreed] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [petName, setPetName] = useState("");
  const [preorder, setPreorder] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [previewStyle, setPreviewStyle] = useState<CardStyleId>("cartel");
  const [photoIndex, setPhotoIndex] = useState<number | null>(null); // null = vista previa

  const selected = packs.find((p) => p.sku === sku) ?? packs[0];
  const price = selected.variant.price_cents;
  const state = { petType, breed, color, description, petName, preorder };

  // Los errores solo se muestran tras el primer intento, y se actualizan
  // mientras se corrige.
  const errors: Errors = submitted ? validate(state) : {};

  // Mascota de la vista previa: la elegida o, hasta entonces, un labrador.
  const subject =
    petType === "gato" ? subjectId("gato", color ?? "atigrado") : subjectId("perro", breed && breed !== OTHER_BREED_ID ? breed : breed ?? "labrador");
  const subjectLabel =
    petType === "gato"
      ? `gato ${CAT_COLORS.find((c) => c.id === color)?.label.toLowerCase() ?? ""}`
      : DOG_BREEDS.find((b) => b.id === breed)?.label ?? "Labrador";

  // ViewContent una vez al entrar (el pack por defecto).
  useEffect(() => {
    trackMetaPixelEvent("ViewContent", {
      content_ids: [selected.sku],
      content_name: product.name,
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

  function choosePet(t: PetType) {
    setPetType(t);
    setPhotoIndex(null);
  }

  async function handleReserve() {
    setSubmitted(true);
    const e = validate(state);
    const first = FIELD_ORDER.find((f) => e[f]);
    if (first) {
      document.getElementById(`campo-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          productSlug: "retrato-mascota",
          variantId: selected.variant.id,
          personalization: {
            kind: "retrato-mascota",
            sku: selected.sku,
            petType,
            breed: petType === "perro" ? breed : undefined,
            color: petType === "gato" ? color : undefined,
            description: petType === "perro" && breed === OTHER_BREED_ID ? description.trim() : undefined,
            petName: petName.trim(),
            preorderAccepted: true,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.url) throw new Error();
      trackMetaPixelEvent("InitiateCheckout", {
        content_ids: [selected.sku],
        content_name: product.name,
        content_type: "product",
        value: price / 100,
        currency: "EUR",
        num_items: 1,
      });
      window.location.href = json.url;
    } catch {
      setServerError("No hemos podido abrir el pago. Inténtalo de nuevo en unos segundos.");
      setSubmitting(false);
    }
  }

  const buttonLabel = submitting ? "Abriendo el pago…" : `Reservar mi Retrato · ${eurES(price)}`;
  const activePhoto = photoIndex === null ? null : photos[photoIndex];

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${active ? "text-white" : "bg-white"}`;
  const chipStyle = (active: boolean) => ({
    background: active ? C.teal : undefined,
    borderColor: active ? C.teal : C.line,
  });
  const errorText = (f: Field) =>
    errors[f] ? (
      <p role="alert" className="mt-2 text-sm" style={{ color: C.red }}>
        {errors[f]}
      </p>
    ) : null;

  return (
    <div lang="es" className="w-full" style={{ background: C.cream, color: C.ink }}>
      {/* ─── Galería + configurador ─── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 md:pt-10 pb-14 grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-7 md:gap-12">
        <div className="md:sticky md:top-6 self-start">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl" style={{ background: C.paper }}>
            {activePhoto ? (
              <Image src={activePhoto.src} alt={activePhoto.alt} fill priority sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="w-[56%] max-w-[300px] -rotate-2">
                  <RetratoCard
                    style={previewStyle}
                    petName={petName}
                    illustration={illustrationFor(subject, previewStyle)}
                    alt={`Ilustración vintage de ${subjectLabel}`}
                    priority
                    sizes="(max-width: 768px) 56vw, 300px"
                  />
                </div>
              </div>
            )}
            <span className="absolute bottom-2 right-3 text-[11px] opacity-60">Imagen ilustrativa</span>
          </div>

          {/* Miniaturas: los 4 estilos (con el nombre escrito) y las fotos. */}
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
                  aria-label={`Ver estilo ${s.label}`}
                  className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-md border-2 flex items-center justify-center"
                  style={{ borderColor: active ? C.teal : "transparent", background: C.paper }}
                >
                  <div className="w-[52%]">
                    <RetratoCard style={s.id} petName={petName} illustration={illustrationFor(subject, s.id)} alt="" sizes="48px" />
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
            Estilo: {CARD_STYLES.find((s) => s.id === previewStyle)?.label}. Tu pack trae los 4 estilos.
          </p>
        </div>

        <div id="reservar" className="scroll-mt-6">
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: C.red }}>
            Primera edición · Preventa
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl leading-[1.05]" style={{ ...serif, fontWeight: 600 }}>
            {product.name}
          </h1>
          <p className="mt-3 leading-relaxed opacity-85">
            Ambientadores aromáticos vintage con la ilustración de su raza y su nombre. Para el coche, el armario o el
            recibidor. Hechos a mano bajo pedido.
          </p>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl" style={serif}>
              {eurES(price)}
            </span>
            <span className="text-sm opacity-70">Precio final · Envío gratis</span>
          </p>

          {/* Pack */}
          <fieldset className="mt-6">
            <legend className="text-sm font-medium mb-3">1. Elige tu pack</legend>
            <div className="space-y-3" role="radiogroup">
              {packs.map(({ sku: s, variant }) => {
                const pack = PACKS[s];
                const isSel = s === sku;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={isSel}
                    onClick={() => setSku(s)}
                    className="relative w-full rounded-lg px-4 py-4 flex items-center gap-3 text-left"
                    style={{ border: `${isSel ? 2 : 1}px solid ${isSel ? C.teal : C.line}`, background: isSel ? "#eef3f1" : "white" }}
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
                      <span className="block font-medium">{variant.label}</span>
                      <span className="block text-xs opacity-70 mt-0.5">
                        {pack.cards} tarjetas · {pack.styles}
                      </span>
                    </span>
                    <span className="text-right flex-shrink-0">
                      <span className="block font-medium">{eurES(variant.price_cents)}</span>
                      <span className="block text-xs opacity-70">{eurES(Math.round(variant.price_cents / pack.cards))} por tarjeta</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Mascota */}
          <fieldset id="campo-petType" className="mt-7">
            <legend className="text-sm font-medium mb-3">2. Tu mascota</legend>
            <div className="flex gap-2">
              {(["perro", "gato"] as PetType[]).map((t) => (
                <button key={t} type="button" aria-pressed={petType === t} onClick={() => choosePet(t)} className={`${chip(petType === t)} flex-1`} style={chipStyle(petType === t)}>
                  {t === "perro" ? "Perro" : "Gato"}
                </button>
              ))}
            </div>
            {errorText("petType")}
          </fieldset>

          {petType === "perro" ? (
            <fieldset id="campo-breed" className="mt-5">
              <legend className="text-sm font-medium mb-3">Raza</legend>
              <div className="flex flex-wrap gap-2">
                {DOG_BREEDS.map((b) => (
                  <button key={b.id} type="button" aria-pressed={breed === b.id} onClick={() => setBreed(b.id)} className={chip(breed === b.id)} style={chipStyle(breed === b.id)}>
                    {b.label}
                  </button>
                ))}
              </div>
              {errorText("breed")}
            </fieldset>
          ) : null}

          {petType === "perro" && breed === OTHER_BREED_ID ? (
            <div id="campo-description" className="mt-5">
              <label htmlFor="descripcion" className="block text-sm font-medium mb-2">
                Describe a tu perro (raza, color, tamaño)
              </label>
              <textarea
                id="descripcion"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={200}
                rows={2}
                placeholder="Ej.: mestizo de podenco, canela con el pecho blanco, mediano"
                className="w-full rounded-md border bg-white px-3 py-2"
                style={{ borderColor: errors.description ? C.red : C.line }}
              />
              <p className="mt-1 text-xs opacity-70">Después te escribimos por email para pedirte una foto.</p>
              {errorText("description")}
            </div>
          ) : null}

          {petType === "gato" ? (
            <fieldset id="campo-color" className="mt-5">
              <legend className="text-sm font-medium mb-3">Color</legend>
              <div className="flex flex-wrap gap-2">
                {CAT_COLORS.map((c) => (
                  <button key={c.id} type="button" aria-pressed={color === c.id} onClick={() => setColor(c.id)} className={chip(color === c.id)} style={chipStyle(color === c.id)}>
                    {c.label}
                  </button>
                ))}
              </div>
              {errorText("color")}
            </fieldset>
          ) : null}

          {/* Nombre, con vista previa pequeña en móvil (la grande queda arriba). */}
          <div id="campo-petName" className="mt-7">
            <label htmlFor="nombre" className="block text-sm font-medium mb-2">
              3. Su nombre
            </label>
            <div className="flex items-center gap-4">
              <input
                id="nombre"
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                maxLength={PET_NAME_MAX}
                autoComplete="off"
                placeholder="Ej.: Toby"
                className="min-w-0 flex-1 rounded-md border bg-white px-3 py-3 text-lg"
                style={{ borderColor: errors.petName ? C.red : C.line }}
                onFocus={() => setPhotoIndex(null)}
              />
              <div className="w-14 flex-shrink-0 md:hidden" aria-hidden>
                <RetratoCard style={previewStyle} petName={petName} illustration={illustrationFor(subject, previewStyle)} alt="" sizes="56px" />
              </div>
            </div>
            <p className="mt-1 text-xs opacity-70">
              {petName.trim().length}/{PET_NAME_MAX} caracteres · Así aparecerá en las tarjetas
            </p>
            {errorText("petName")}
          </div>

          <p className="mt-6 text-sm opacity-80">
            Aroma: <strong>{PREORDER.scent}</strong>
          </p>

          {/* Aviso de preventa + casilla obligatoria + botón */}
          <div className="mt-5 rounded-lg px-4 py-3 text-sm leading-relaxed" style={{ background: "#efe3cc" }}>
            <strong>Primera edición · Preventa</strong> · Envío a partir del {PREORDER.shipFromShort} · Reembolso completo si no sale adelante.{" "}
            <Link href={PREORDER.conditionsPath} className="underline underline-offset-2">
              Ver condiciones
            </Link>
          </div>

          <div id="campo-preorder" className="mt-4">
            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input type="checkbox" checked={preorder} onChange={(e) => setPreorder(e.target.checked)} className="mt-0.5 h-5 w-5 flex-shrink-0 accent-[#2f5d62]" />
              <span>Entiendo que es una preventa con envío a partir del {PREORDER.shipFromShort}.</span>
            </label>
            {errorText("preorder")}
          </div>

          <button
            ref={buyRef}
            type="button"
            onClick={handleReserve}
            disabled={submitting}
            className="mt-5 w-full rounded-full py-4 text-base font-medium text-white disabled:opacity-60"
            style={{ background: C.red }}
          >
            {buttonLabel}
          </button>
          {serverError ? (
            <p role="alert" className="mt-3 text-sm" style={{ color: C.red }}>
              {serverError}
            </p>
          ) : null}
          <p className="mt-3 text-center text-xs opacity-70">Pago seguro con tarjeta, Bizum y otros métodos · Cancelación gratuita antes del envío</p>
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
          onClick={() => {
            if (!petType || !petName.trim() || !preorder) {
              document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
              setTimeout(handleReserve, 400);
            } else {
              handleReserve();
            }
          }}
          className="w-full rounded-full py-3.5 font-medium text-white"
          style={{ background: C.red }}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

// ─── Secciones bajo el configurador ─────────────────────────

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Cuándo lo recibo?",
    a: `Es una preventa: enviamos la primera edición a partir del ${PREORDER.shipFrom}, por correo con seguimiento (PostNL) desde Países Bajos. El envío suele tardar ${PREORDER.transitTime}. Si hubiera cualquier retraso, te avisamos y puedes cancelar sin coste.`,
  },
  {
    q: "¿Cuánto dura el aroma?",
    a: "Cada tarjeta perfuma aproximadamente una semana. Depende del calor y la ventilación: en un coche al sol dura menos. Si usas una tarjeta cada vez, el Retrato 8 te da unas 8 semanas de aroma.",
  },
  {
    q: "¿Elimina los olores?",
    a: "No. Es un ambientador: perfuma el espacio con un aroma suave a algodón limpio, pero no elimina olores.",
  },
  {
    q: "¿Puedo cancelar?",
    a: "Sí. Puedes cancelar gratis en cualquier momento antes del envío y te devolvemos el importe completo. Escríbenos a info@velle.es con tu número de pedido.",
  },
  {
    q: "¿Y si la primera edición no sale adelante?",
    a: `Si no recibimos al menos ${PREORDER.minOrders} pedidos antes del ${PREORDER.deadline}, cancelamos todos los pedidos y te devolvemos el importe completo en ${PREORDER.refundDays} días hábiles, al mismo método de pago.`,
  },
  {
    q: "¿Se puede devolver?",
    a: "Al ser un producto personalizado con el nombre de tu mascota, no se aplica el derecho de desistimiento de 14 días después de la entrega. Pero si una tarjeta llega dañada o con un error, la rehacemos gratis.",
  },
  {
    q: "¿Y si tengo alergias o sensibilidad a los perfumes?",
    a: "Escríbenos antes de reservar y te contamos la composición de la fragancia. Mantén las tarjetas fuera del alcance de niños y mascotas, que no toquen plásticos ni tapicerías, y en el coche cuélgala donde no te quite visibilidad.",
  },
  {
    q: "¿Cómo es la personalización?",
    a: `Cada tarjeta lleva una ilustración vintage de la raza de tu perro (o del color de tu gato) y su nombre, de hasta ${PET_NAME_MAX} caracteres. El pack trae 4 estilos: cartel años 50, sello postal, etiqueta de viaje y póster retro. Revisamos cada nombre a mano antes de imprimir.`,
  },
  {
    q: "Mi perro es de otra raza o mestizo",
    a: "Elige «Otra raza o mestizo» y descríbelo. Después te escribimos por email para pedirte una foto y adaptar la ilustración a su color y su forma.",
  },
];

function Sections({ photos }: { photos: Photo[] }) {
  const photoFor = (where: string) => photos.find((p) => p.where === where);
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
            ["Eliges", "Su raza (o su color, si es gato) y su nombre."],
            ["Lo preparamos", "Componemos sus tarjetas y las imprimimos y cortamos a mano en nuestro taller de Países Bajos."],
            ["Lo cuelgas", "Te llega por correo en un sobre. Cuélgalo en el coche, el armario o la entrada."],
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
              ["coche", "En el coche", "Del retrovisor o del reposacabezas, donde no te quite visibilidad."],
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

      {/* Qué incluye */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        <h2 className={`${h2} text-center`} style={serif}>
          Qué incluye
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {(["RETRATO-8", "RETRATO-4"] as RetratoSku[]).map((s) => {
            const pack = PACKS[s];
            return (
              <div key={s} className="rounded-xl bg-white p-6" style={{ border: `1px solid ${C.line}` }}>
                <p className="text-xl" style={serif}>
                  Retrato {pack.cards} {pack.badge ? <span className="ml-2 align-middle rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide text-white" style={{ background: C.red, fontFamily: "inherit" }}>{pack.badge}</span> : null}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li>
                    ✓ {pack.cards} tarjetas aromáticas, {pack.styles}
                  </li>
                  {INCLUDES_COMMON.map((x) => (
                    <li key={x}>✓ {x}</li>
                  ))}
                  <li>✓ Unas {pack.cards} semanas de aroma, usando una tarjeta cada vez</li>
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Por qué preventa */}
      <section className="py-12 text-white" style={{ background: C.teal }}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className={h2} style={serif}>
            ¿Por qué en preventa?
          </h2>
          <p className="mt-4 leading-relaxed opacity-95">
            Cada pack se hace a mano y bajo pedido, con el nombre de tu mascota. Esta es nuestra primera edición: en vez de
            fabricar a ciegas, abrimos reservas. Si llegamos a {PREORDER.minOrders} pedidos antes del {PREORDER.deadline}, la
            producimos y la enviamos a partir del {PREORDER.shipFrom}. Si no, te devolvemos el importe completo en{" "}
            {PREORDER.refundDays} días hábiles. Y puedes cancelar gratis en cualquier momento antes del envío.
          </p>
          <Link href={PREORDER.conditionsPath} className="mt-5 inline-block underline underline-offset-4">
            Leer las condiciones de la preventa
          </Link>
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
            <li>✓ Envío gratis a España peninsular y Baleares.</li>
            <li>✓ Por correo con seguimiento (PostNL) desde Países Bajos, en un sobre.</li>
            <li>✓ Envío a partir del {PREORDER.shipFrom}; suele tardar {PREORDER.transitTime}.</li>
            <li>✗ No enviamos a Canarias, Ceuta ni Melilla. Si un pedido llega con una de esas direcciones, lo cancelamos y te devolvemos el importe.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
