// "Retrato de tu mascota": configuración única del producto en preventa.
// Todo lo que haya que cambiar (razas, colores, packs, fechas, textos de la
// preventa) se cambia aquí; la landing, la validación del servidor y el pago
// leen de este archivo.

import illustrations from "./retratoIllustrations.json";

export const RETRATO_SLUG = "retrato-mascota";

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
  "RETRATO-8": { cards: 8, styles: "4 estilos × 2", badge: "Mejor valor", isDefault: true },
  "RETRATO-4": { cards: 4, styles: "4 estilos" },
};

// ─── Mascota ───────────────────────────────────────────────

export type PetType = "perro" | "gato";

// Razas de perro. Para añadir una: una línea aquí y sus ilustraciones en
// public/retrato/ilustraciones/{id}/ (las genera scripts/retrato/fal-generate.mjs).
export const DOG_BREEDS = [
  { id: "labrador", label: "Labrador" },
  { id: "bulldog-frances", label: "Bulldog francés" },
  { id: "teckel", label: "Teckel" },
  { id: "border-collie", label: "Border Collie" },
  { id: "otra", label: "Otra raza o mestizo" },
] as const;

export const CAT_COLORS = [
  { id: "atigrado", label: "Atigrado" },
  { id: "negro", label: "Negro" },
  { id: "blanco", label: "Blanco" },
  { id: "naranja", label: "Naranja" },
  { id: "tricolor", label: "Tricolor" },
  { id: "gris", label: "Gris" },
] as const;

export type DogBreedId = (typeof DOG_BREEDS)[number]["id"];
export type CatColorId = (typeof CAT_COLORS)[number]["id"];

export const OTHER_BREED_ID: DogBreedId = "otra";

// Nombre de la mascota: máximo 12 caracteres; letras (con tildes y ñ),
// números, espacios y . ' - &. Así quedan fuera los emojis y los símbolos
// que no se pueden imprimir bien.
export const PET_NAME_MAX = 12;
export const PET_NAME_PATTERN = /^[\p{L}\p{N} .'’&-]+$/u;

// ─── Estilos de las tarjetas ───────────────────────────────

export const CARD_STYLES = [
  { id: "cartel", label: "Cartel años 50" },
  { id: "sello", label: "Sello postal" },
  { id: "etiqueta", label: "Etiqueta de viaje" },
  { id: "poster", label: "Póster retro" },
] as const;

export type CardStyleId = (typeof CARD_STYLES)[number]["id"];

// Carpeta de la ilustración de cada mascota: perro → su raza, gato → "gato-{color}".
export function subjectId(petType: PetType, breedOrColor: string): string {
  return petType === "gato" ? `gato-${breedOrColor}` : breedOrColor;
}

// Ilustraciones ya generadas y aprobadas: retratoIllustrations.json lo
// escribe scripts/retrato/publish-illustrations.mjs. Si falta una, la tarjeta
// muestra un marcador de posición.
const ILLUSTRATIONS = illustrations as Record<string, Partial<Record<CardStyleId, string>>>;

export function illustrationFor(subject: string, style: CardStyleId): string | null {
  return ILLUSTRATIONS[subject]?.[style] ?? null;
}

// Texto de la mascota para el pedido, el email y Stripe: "Perro · Teckel".
export function petSummary(p: { petType: PetType; breed?: string; color?: string }): string {
  if (p.petType === "gato") {
    const color = CAT_COLORS.find((c) => c.id === p.color)?.label ?? p.color ?? "";
    return `Gato · ${color}`;
  }
  const breed = DOG_BREEDS.find((b) => b.id === p.breed)?.label ?? p.breed ?? "";
  return `Perro · ${breed}`;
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
  { file: "coche.webp", alt: "Tarjeta aromática con la ilustración de un perro y su nombre colgada del retrovisor de un coche", where: "coche" },
  { file: "armario.webp", alt: "Tarjeta aromática colgada en la barra de un armario entre la ropa", where: "armario" },
  { file: "recibidor.webp", alt: "Tarjeta aromática colgada de un perchero en el recibidor", where: "recibidor" },
  { file: "pack.webp", alt: "Las tarjetas del pack con sus cuatro estilos vintage junto al sobre en que se envían", where: null },
  { file: "regalo.webp", alt: "Sobre con las tarjetas aromáticas preparado para regalar", where: null },
] as const;

// Qué incluye cada pack (sección "Qué incluye"). Confirmar el cordón.
export const INCLUDES_COMMON = [
  "Ilustración vintage de su raza (o su color, si es gato) con su nombre",
  `Aroma ${PREORDER.scent}`,
  "Cordón para colgar cada tarjeta",
  "Todo en un sobre, listo para regalar",
];
