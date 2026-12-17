// Pimpi: parches de hidrocoloide con forma de estrella (17 dic 2026).
// Test de demanda en España del 7 al 11 de enero de 2027 con reserva sin
// pagar (/api/reserva): el producto aún no existe. Todo lo de la página sale
// de aquí.
//
// Estética: inspirada en el tono de las marcas de parches de estrella
// (desenfadado, el grano no se esconde), con marca, colores y textos propios.
// No usar amarillo con carita sonriente ni copiar envases, nombres, textos o
// fotos de otra marca.
//
// Promesas: el hidrocoloide absorbe, protege y ayuda a no tocar el grano.
// Nunca "cura", "elimina" ni "trata el acné": eso es una afirmación médica.

export const PIMPI_SLUG = "parches-pimpi";
export const PIMPI_PATH = `/products/${PIMPI_SLUG}`;
export const PIMPI_BRAND = "Pimpi";

export const PIMPI_COLORS = {
  blue: "#2340FF", // azul eléctrico: fondo principal
  pink: "#FF3D8B", // rosa fuerte: estrellas y botones
  lime: "#C8F560", // lima: acentos
  ink: "#0B0F3A", // azul tinta: texto
  paper: "#FFF5FA", // blanco rosado: fondo de secciones
} as const;

// Contenido de la caja. Provisional (17 dic 2026): confirmar con el
// proveedor antes de vender de verdad.
export const PIMPI_BOX = {
  stars: 32,
  sizes: "2 tamaños",
} as const;

export type PimpiSku = "PIMPI-1" | "PIMPI-3";

// Precio de lanzamiento, sin precio "antes" tachado: no ha habido otro
// precio (Omnibus). Envío gratis en los dos.
export const PIMPI_PACKS: Record<PimpiSku, { label: string; boxes: number; priceCents: number; badge?: string; isDefault?: boolean }> = {
  "PIMPI-3": { label: "3 cajas", boxes: 3, priceCents: 1995, badge: "Más popular", isDefault: true },
  "PIMPI-1": { label: "1 caja", boxes: 1, priceCents: 995 },
};
export const PIMPI_PACK_ORDER: readonly PimpiSku[] = ["PIMPI-3", "PIMPI-1"];

export function isPimpiSku(v: unknown): v is PimpiSku {
  return typeof v === "string" && v in PIMPI_PACKS;
}

export const PIMPI_HERO = {
  title: "¿Grano? Ponle una estrella.",
  intro:
    "Parches de hidrocoloide con forma de estrella. Absorben, protegen el grano y te ayudan a no tocarlo. A la vista o mientras duermes.",
};

export const PIMPI_BENEFITS = [
  { title: "Absorbe", text: "El hidrocoloide absorbe el líquido del grano. Cuando la estrella se pone blanca, ha hecho su trabajo." },
  { title: "Protege", text: "Lo tapa del roce, de la suciedad y de tus dedos." },
  { title: "Manos fuera", text: "Con una estrella encima es mucho más difícil tocarlo o explotarlo." },
  { title: "Sin esconderte", text: "Un grano no es para tanto. Llévalo a la vista, hecho un pimpi." },
];

export const PIMPI_STEPS = [
  "Lava y seca bien la zona.",
  "Pega la estrella encima del grano y presiona unos segundos.",
  "Déjala unas horas o toda la noche. Cuando se ponga blanca, cámbiala por otra.",
];

// La reserva: qué pasa después de pulsar el botón.
export const PIMPI_RESERVATION_NOTE =
  "No pagas nada ahora. Cuando salga la primera tirada te escribimos por WhatsApp con el enlace de pago y la fecha de envío. Si ya no te interesa, no pasa nada.";

export const PIMPI_FAQ = [
  {
    q: "¿Cómo funciona la reserva?",
    a: PIMPI_RESERVATION_NOTE,
  },
  {
    q: "¿Qué es el hidrocoloide?",
    a: "Un material que se usa desde hace años en apósitos. Absorbe el líquido de la herida o del grano y forma un gel que lo mantiene tapado y protegido.",
  },
  {
    q: "¿Sirven para cualquier grano?",
    a: "Funcionan mejor en granos con punta blanca. En granos profundos o que duelen sin punta hacen menos. No son un tratamiento médico: si tienes acné que no se va, consulta con tu dermatólogo.",
  },
  {
    q: "¿Cuántas estrellas trae cada caja?",
    a: `${PIMPI_BOX.stars} estrellas en ${PIMPI_BOX.sizes}.`,
  },
  {
    q: "¿Cuánto cuesta el envío?",
    a: "Nada: el envío es gratis a España peninsular y Baleares. De momento no enviamos a Canarias, Ceuta ni Melilla.",
  },
];

// Casilla de ofertas por email en el formulario de reserva. Sin marcar.
export const PIMPI_MARKETING_CONSENT_TEXT =
  "Quiero recibir por email ofertas y novedades de Pimpi (Velle). Puedo darme de baja cuando quiera.";
