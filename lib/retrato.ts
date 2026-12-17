// Tarjetas aromáticas: configuración única del producto.
// Todo lo que haya que cambiar (diseños, packs, fechas, textos) se cambia
// aquí; la landing, la validación del servidor y el pedido leen de este
// archivo.
//
// Test de enero 2027 (decisión del dueño, 17 dic 2026): reserva sin pagar,
// como Pimpi, a precio de impulso (4 por 12,95 €, 8 por 19,95 €). Las reservas
// son la métrica para decidir una importación pequeña; a quien reserva le
// escribimos por WhatsApp con el enlace de pago cuando haya tarjetas.
// Sustituye al contrareembolso a 29,95/39,95 € del 16 dic. Sin "hecho a mano
// en Países Bajos".
//
// Los diseños están hechos de antemano, uno por raza de perro o color de gato.
// No llevan el nombre de la mascota: el producto no es personalizado.

import illustrations from "./retratoIllustrations.json";

// El producto es genérico en la base de datos ("Tarjetas aromáticas", y así
// sale en Stripe y en el extracto del banco). La marca solo vive aquí: para
// cambiarla, cambia BRAND_NAME.
export const RETRATO_SLUG = "tarjetas-aromaticas";
export const BRAND_NAME = "Las Tarjetas de Don Chucho";

// ─── Primera edición ───────────────────────────────────────

export const EDITION = {
  // Fecha real de envío, a la vista en la página, el formulario y el email al
  // operador: el producto aún no existe, así que nadie debe esperar 24–72 h.
  shipFrom: "9 de febrero de 2027",
  shipFromShort: "9 de febrero",
  // Plazo de entrega que dicen los correos "en preparación" y "enviado".
  // Provisional (17 dic 2026): el dueño lo fija cuando sepa desde dónde y con
  // qué transportista se envía.
  deliveryTime: "3–5 días laborables",
  // Aroma único del test: se muestra como información, no como opción.
  scent: "Algodón limpio",
} as const;

// Casilla de ofertas por email en el formulario de pedido (16 dic 2026). Sin
// marcar por defecto. Este texto exacto se guarda con el pedido como prueba
// del consentimiento: si lo cambias, los pedidos nuevos guardan el nuevo.
export const MARKETING_CONSENT_TEXT =
  "Quiero recibir por email ofertas y novedades de Las Tarjetas de Don Chucho (Velle). Puedo darme de baja cuando quiera.";

// Nota de la reserva: la página y el formulario.
export const RESERVATION_NOTE =
  `No pagas nada ahora. Cuando salga la primera edición (prevista a partir del ${EDITION.shipFromShort}) te escribimos por WhatsApp con el enlace de pago. Si ya no te interesa, no pasa nada.`;

// ─── Packs ─────────────────────────────────────────────────
// La clave es el SKU de product_variants.sku (migración 0009). Con la reserva
// (17 dic 2026) el precio vive aquí: el servidor lo toma de PACKS al guardar
// la reserva (lib/reservations.ts). Los precios de la base de datos (29,95 /
// 39,95 €) eran los del contrareembolso y ya no se usan en la página.

export type RetratoSku = "RETRATO-8" | "RETRATO-4";

// shippingCents: lo que paga el cliente por el envío, sumado al precio. 16 dic 2026 (decisión del dueño): envío gratis en los dos
// packs; el Pack 4 pasa de 24,95 € + 4,95 € de envío a 29,95 € (migración 0012).
// perk: lo que da el pack más allá del precio (duración real: ~1 semana por
// tarjeta, ver FAQ). El del Pack 8 empuja a elegirlo por algo más que el
// precio por tarjeta.
export const PACKS: Record<RetratoSku, { label: string; priceCents: number; cards: number; styles: string; shippingCents: number; perk: string; badge?: string; isDefault?: boolean }> = {
  "RETRATO-8": { label: "Pack 8", priceCents: 1995, cards: 8, styles: "4 personajes × 2", shippingCents: 0, perk: "Casi 2 meses de aroma, o coche y casa a la vez", badge: "Mejor valor", isDefault: true },
  "RETRATO-4": { label: "Pack 4", priceCents: 1295, cards: 4, styles: "4 personajes", shippingCents: 0, perk: "Alrededor de 1 mes de aroma" },
};

export function isRetratoSku(v: unknown): v is RetratoSku {
  return v === "RETRATO-8" || v === "RETRATO-4";
}

// "Envío gratis" o "Envío 4,95 €" para un pack.
export function shippingText(sku: RetratoSku): string {
  const c = PACKS[sku].shippingCents;
  return c === 0 ? "Envío gratis" : `Envío ${eurES(c)}`;
}

// Orden en la página. 16 dic 2026 (decisión del dueño): el Pack 8 va primero y
// elegido por defecto, por margen (≈16,70 € frente a ≈11,60 € por pedido
// contrareembolso entregado). Sustituye al Pack 4 por defecto del 15 dic.
export const PACK_ORDER: readonly RetratoSku[] = ["RETRATO-8", "RETRATO-4"];

// ─── Diseños ───────────────────────────────────────────────
// Uno por raza o color. Para añadir uno: una línea aquí, su descripción en
// scripts/retrato/prompts.mjs y sus 4 ilustraciones (fal-generate.mjs).
// `title` es la raza que lleva la placa de la tarjeta, bajo el personaje.

export type PetType = "perro" | "gato";

export const DESIGNS = [
  { id: "labrador", petType: "perro", label: "Labrador", title: "Labrador" },
  { id: "teckel", petType: "perro", label: "Teckel", title: "Teckel" },
  { id: "bulldog-frances", petType: "perro", label: "Bulldog francés", title: "Bulldog francés" },
  { id: "gato-atigrado", petType: "gato", label: "Gato atigrado", title: "Gato atigrado" },
  { id: "gato-negro", petType: "gato", label: "Gato negro", title: "Gato negro" },
  { id: "gato-naranja", petType: "gato", label: "Gato naranja", title: "Gato naranja" },
] as const satisfies readonly { id: string; petType: PetType; label: string; title: string }[];

export type DesignId = (typeof DESIGNS)[number]["id"];
export const DESIGN_IDS = DESIGNS.map((d) => d.id) as [DesignId, ...DesignId[]];

export function designById(id: string) {
  return DESIGNS.find((d) => d.id === id);
}

// ─── Personajes de las tarjetas ────────────────────────────
// Cada pack trae los 4 personajes del diseño elegido (ilustración antigua y
// óleo clásico). El id es el nombre del archivo de la ilustración; el label
// va impreso en la placa de la tarjeta.

export const CARD_STYLES = [
  { id: "alpino", label: "El Alpino" },
  { id: "invierno", label: "Tarde de invierno" },
  { id: "capitan", label: "El Capitán" },
  { id: "boina", label: "Boina y café" },
] as const;

export type CardStyleId = (typeof CARD_STYLES)[number]["id"];

// Ilustraciones ya generadas y aprobadas: retratoIllustrations.json lo
// escribe scripts/retrato/publish-illustrations.mjs. Si falta una, la tarjeta
// muestra un marcador de posición.
const ILLUSTRATIONS = illustrations as Record<string, Partial<Record<CardStyleId, string>>>;

export function illustrationFor(design: string, style: CardStyleId): string | null {
  return ILLUSTRATIONS[design]?.[style] ?? null;
}

// ─── Ángulos de los anuncios ───────────────────────────────
// Cada anuncio enlaza con ?angulo=… para que el titular repita su mensaje
// (sin parámetro: "raza"). Salen de la investigación del 15 dic 2026
// (docs/marketing/diversificacion-las-tarjetas-de-don-chucho-2026-12-15.html).
// Regla de copy: el producto perfuma, nunca "elimina" ni "quita" olores.

export type AngleId = "raza" | "regalo" | "olor" | "duracion" | "distinto";

export const ANGLES: Record<AngleId, { tagline: string; intro: string }> = {
  raza: {
    tagline: "Tu raza, retratada como un personaje de época.",
    intro: "Tarjetas aromáticas con el retrato de época de tu perro o de tu gato.",
  },
  regalo: {
    tagline: "El regalo para quien adora a su perro o a su gato.",
    intro: "Tarjetas aromáticas con el retrato de época de su perro o de su gato.",
  },
  olor: {
    tagline: "Que tu coche huela a algodón limpio, también los días de perro mojado.",
    intro: "Tarjetas aromáticas con aroma a algodón limpio y el retrato de época de tu perro o de tu gato.",
  },
  // Objeción "los ambientadores de papel no duran nada". Cada tarjeta dura
  // ~1 semana (ver FAQ): nunca decir que una tarjeta dura semanas. Lo que dura
  // es el pack, y el cambio semanal es parte del producto.
  duracion: {
    tagline: "Un pack, unas 8 semanas de aroma. Y cada semana, un personaje nuevo.",
    intro: "Tarjetas aromáticas con el retrato de época de tu perro o de tu gato: cuando una se apaga, cuelgas la siguiente.",
  },
  // Vaca morada: no parecernos a ningún ambientador.
  distinto: {
    tagline: "Se acabaron los ambientadores aburridos.",
    intro: "Tarjetas aromáticas con el retrato de época de tu perro o de tu gato, vestido de personaje.",
  },
};

export function isAngleId(v: unknown): v is AngleId {
  return v === "raza" || v === "regalo" || v === "olor" || v === "duracion" || v === "distinto";
}

export function isDesignId(v: unknown): v is DesignId {
  return typeof v === "string" && (DESIGN_IDS as readonly string[]).includes(v);
}

// Precio en formato español: "39,95 €".
export function eurES(cents: number): string {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(cents / 100);
}

// ─── Fotos de la landing ───────────────────────────────────
// Mockups generados con IA (scripts/retrato/fal-generate.mjs), siempre con el
// aviso "Imagen ilustrativa". La página solo muestra los archivos que ya
// existen en public/retrato/fotos/.
// Los cinco ángulos en una lista arriba de la página, para que cualquier
// anuncio lleve a todos (el test usa pocos anuncios). Mismas reglas de copy.
// {porTarjeta} = precio por tarjeta del Pack 8.
export const HERO_BULLETS = [
  "Tu raza, retratada como un personaje de época: nada que ver con un ambientador aburrido",
  "Huele a algodón limpio en el coche, el armario o el recibidor, también si tienes perro",
  "Unas 8 semanas de aroma con el Pack 8: cada semana, un personaje nuevo",
  "El regalo para quien adora a su perro o a su gato, en un sobre listo para regalar",
  "Desde {porTarjeta} la tarjeta, con envío gratis",
] as const;

// benefit: el beneficio que se lee sobre cada foto de la galería (estilo
// texto sobre vídeo, como los anuncios de Drift). Regla de copy: perfuma,
// nunca "elimina" ni "quita" olores. {porTarjeta} se sustituye por el precio
// por tarjeta del Pack 8, leído de la base de datos.
export const PREVIEW_BENEFIT = "4 personajes de tu raza: uno nuevo cada semana";
export const PHOTOS = [
  { file: "pack.webp", alt: "Las cuatro tarjetas del Labrador (El Alpino, Tarde de invierno, El Capitán y Boina y café) junto al sobre", where: null, benefit: "8 tarjetas, unas 8 semanas de aroma, a {porTarjeta} cada una" },
  { file: "coche.webp", alt: "Tarjeta del Teckel «Boina y café» colgada del retrovisor de un coche", where: "coche", benefit: "Tu coche huele a algodón limpio, también los días de perro mojado" },
  { file: "armario.webp", alt: "Tarjeta del gato atigrado «Tarde de invierno» colgada en la barra de un armario entre la ropa", where: "armario", benefit: "Tu ropa huele a algodón limpio, aunque tu perro duerma en el sofá" },
  { file: "recibidor.webp", alt: "Tarjeta del Labrador «El Alpino» colgada de un perchero en el recibidor", where: "recibidor", benefit: "Se acabaron los ambientadores aburridos: este lleva a tu perro" },
  { file: "regalo.webp", alt: "Tarjetas de varios diseños asomando de un sobre de papel kraft atado con cordel, listas para regalar", where: null, benefit: "El regalo para quien adora a su perro o a su gato, listo en su sobre" },
] as const;

// Qué incluye cada pack (sección "Qué incluye"). Confirmar el cordón.
export const INCLUDES_COMMON = [
  "Retratos de estilo antiguo de la raza o el gato que elijas",
  `Aroma ${EDITION.scent}`,
  "Cordón para colgar cada tarjeta",
  "Todo en un sobre, listo para regalar",
];
