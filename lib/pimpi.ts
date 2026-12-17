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
// Kit (17 dic 2026, decisión del dueño): el pack grande lleva además 40
// discos limpiadores con nuestra marca, para subir el pedido medio. Son los
// de un proveedor de Alibaba (bolsa plana de 40, ≈140 g, ≈1,06 €), que entran
// en el sobre. Llevan cúrcuma, vitamina C y ácido kójico: el kójico está
// limitado en la UE al 1 % en productos de cara (Reglamento 2024/996), así que
// antes de vender de verdad hay que pedir la fórmula y los papeles de
// cosmético. Textos de los discos: limpian y preparan la piel para la
// estrella; nunca "aclaran manchas", "blanquean" ni "iluminan".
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

// Contenido de la caja (17 dic 2026): el proveedor de Alibaba elegido por el
// dueño (Dongguan Chuancheng, modelo CC-AP28, ≈0,17 €/caja, logo propio,
// marcado CE) trae 28 estrellas de hidrocoloide con ácido salicílico, aceite
// de árbol de té y centella asiática, sin perfume. Los ingredientes se
// nombran tal cual; nunca prometer que "eliminan" o "tratan" el acné.
export const PIMPI_BOX = {
  stars: 28,
  ingredients: ["Hidrocoloide", "Ácido salicílico", "Árbol de té", "Centella asiática"],
} as const;

export const PIMPI_PADS = { count: 40, label: "40 discos limpiadores" } as const;

export type PimpiSku = "PIMPI-KIT" | "PIMPI-3" | "PIMPI-1";

// Precio de lanzamiento, sin precio "antes" tachado: no ha habido otro
// precio (Omnibus). Envío gratis en todos. El Kit va primero y elegido; el
// pack de 3 cajas solo, al lado, hace que el Kit se vea como la mejor compra.
export const PIMPI_PACKS: Record<PimpiSku, { label: string; boxes: number; pads: boolean; priceCents: number; badge?: string; isDefault?: boolean }> = {
  "PIMPI-KIT": { label: "Kit Pimpi", boxes: 3, pads: true, priceCents: 2495, badge: "Más popular", isDefault: true },
  "PIMPI-3": { label: "3 cajas", boxes: 3, pads: false, priceCents: 1995 },
  "PIMPI-1": { label: "1 caja", boxes: 1, pads: false, priceCents: 995 },
};
export const PIMPI_PACK_ORDER: readonly PimpiSku[] = ["PIMPI-KIT", "PIMPI-3", "PIMPI-1"];

// "84 estrellas + 40 discos limpiadores"
export function pimpiContents(sku: PimpiSku): string {
  const p = PIMPI_PACKS[sku];
  return `${p.boxes * PIMPI_BOX.stars} estrellas${p.pads ? ` + ${PIMPI_PADS.label}` : ""}`;
}

export function isPimpiSku(v: unknown): v is PimpiSku {
  return typeof v === "string" && v in PIMPI_PACKS;
}

export const PIMPI_HERO = {
  title: "¿Grano? Ponle una estrella.",
  // Bajo el titular, en puntos con estrellas de colores (17 dic 2026, el dueño).
  bullets: [
    "Hidrocoloide con ácido salicílico y árbol de té",
    "Absorbe y protege el grano",
    "Te ayuda a no tocarlo",
    "A la vista o mientras duermes",
  ],
  // Descripción de la página para buscadores y enlaces compartidos.
  intro:
    "Parches de hidrocoloide con forma de estrella, con ácido salicílico y árbol de té. Absorben, protegen el grano y te ayudan a no tocarlo. A la vista o mientras duermes.",
};

export const PIMPI_BENEFITS = [
  { title: "Absorbe", text: "El hidrocoloide absorbe el líquido del grano. Cuando la estrella se pone blanca, ha hecho su trabajo." },
  { title: "Protege", text: "Lo tapa del roce, de la suciedad y de tus dedos." },
  { title: "Manos fuera", text: "Con una estrella encima es mucho más difícil tocarlo o explotarlo." },
  { title: "Sin esconderte", text: "Un grano no es para tanto. Llévalo a la vista, hecho un pimpi." },
];

export const PIMPI_STEPS = [
  "Limpia la zona con un disco limpiador (o con agua y jabón) y sécala bien: así la estrella se pega mejor.",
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
    a: `${PIMPI_BOX.stars} estrellas.`,
  },
  {
    q: "¿Qué llevan las estrellas?",
    a: "Hidrocoloide, con ácido salicílico, aceite de árbol de té y centella asiática. Sin perfume. Si tienes la piel muy sensible o alergia a alguno de estos ingredientes, pruébala antes en una zona pequeña.",
  },
  {
    q: "¿Qué son los discos limpiadores del Kit?",
    a: `${PIMPI_PADS.count} discos empapados en un limpiador suave con cúrcuma y vitamina C, en una bolsa plana con cierre. Úsalos para limpiar la piel antes de ponerte la estrella: sobre piel limpia y seca, se pega mejor y aguanta más.`,
  },
  {
    q: "¿Cuánto cuesta el envío?",
    a: "Nada: el envío es gratis a España peninsular y Baleares. De momento no enviamos a Canarias, Ceuta ni Melilla.",
  },
];

// Casilla de ofertas por email en el formulario de reserva. Sin marcar.
export const PIMPI_MARKETING_CONSENT_TEXT =
  "Quiero recibir por email ofertas y novedades de Pimpi (Velle). Puedo darme de baja cuando quiera.";
