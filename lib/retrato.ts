// Preventa de tarjetas aromáticas: configuración única del producto.
// Todo lo que haya que cambiar (diseños, packs, fechas, textos de la preventa)
// se cambia aquí; la landing, la validación del servidor y el pago leen de
// este archivo.
//
// Los diseños están hechos de antemano, uno por raza de perro o color de gato.
// No llevan el nombre de la mascota: el producto no es personalizado.

import illustrations from "./retratoIllustrations.json";

// El producto es genérico en la base de datos ("Tarjetas aromáticas", y así
// sale en Stripe y en el extracto del banco). La marca solo vive aquí: para
// cambiarla, cambia BRAND_NAME.
export const RETRATO_SLUG = "tarjetas-aromaticas";
export const BRAND_NAME = "Las Tarjetas de Don Chucho";

// ─── Preventa ──────────────────────────────────────────────

export const PREORDER = {
  shipFrom: "9 de febrero de 2027",
  shipFromShort: "9 de febrero",
  minOrders: 20,
  deadline: "17 de enero de 2027",
  refundDays: 5,
  conditionsPath: "/condiciones-preventa",
  // Aroma único del test: se muestra como información, no como opción.
  scent: "Algodón limpio",
  // Estimación de PostNL desde Países Bajos a España (pendiente de confirmar).
  transitTime: "3–7 días hábiles",
} as const;

// ─── Packs ─────────────────────────────────────────────────
// La clave es el SKU de product_variants.sku (migración 0009). El precio sale
// siempre de la base de datos; aquí solo va lo que se muestra alrededor.

export type RetratoSku = "RETRATO-8" | "RETRATO-4";

export const PACKS: Record<RetratoSku, { cards: number; styles: string; badge?: string; isDefault?: boolean }> = {
  "RETRATO-8": { cards: 8, styles: "4 personajes × 2", badge: "Mejor valor", isDefault: true },
  "RETRATO-4": { cards: 4, styles: "4 personajes" },
};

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

// Precio en formato español: "39,95 €".
export function eurES(cents: number): string {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(cents / 100);
}

// ─── Fotos de la landing ───────────────────────────────────
// Mockups generados con IA (scripts/retrato/fal-generate.mjs), siempre con el
// aviso "Imagen ilustrativa". La página solo muestra los archivos que ya
// existen en public/retrato/fotos/.
export const PHOTOS = [
  { file: "pack.webp", alt: "Las cuatro tarjetas del Labrador (El Alpino, Tarde de invierno, El Capitán y Boina y café) junto al sobre", where: null },
  { file: "coche.webp", alt: "Tarjeta del Teckel «Boina y café» colgada del retrovisor de un coche", where: "coche" },
  { file: "armario.webp", alt: "Tarjeta del gato atigrado «Tarde de invierno» colgada en la barra de un armario entre la ropa", where: "armario" },
  { file: "recibidor.webp", alt: "Tarjeta del Labrador «El Alpino» colgada de un perchero en el recibidor", where: "recibidor" },
  { file: "regalo.webp", alt: "Tarjetas de varios diseños asomando de un sobre de papel kraft atado con cordel, listas para regalar", where: null },
] as const;

// Qué incluye cada pack (sección "Qué incluye"). Confirmar el cordón.
export const INCLUDES_COMMON = [
  "Retratos de estilo antiguo de la raza o el gato que elijas",
  `Aroma ${PREORDER.scent}`,
  "Cordón para colgar cada tarjeta",
  "Todo en un sobre, listo para regalar",
];
