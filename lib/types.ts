export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "payment_failed"
  | "sent_to_gelato"
  | "fulfilled"
  | "canceled"
  // Cash on delivery: ordered, not paid yet (the customer pays the courier).
  | "cod_pending";

// Order here drives both the swatch-picker order (StarMapProductClient.tsx
// maps over this array) and which theme customers see first -- "galaxy" is
// first deliberately, it's the default/hero look.
export const STAR_MAP_THEMES = [
  "galaxy",
  "deep-blue",
  "midnight",
  "black",
  "ivory",
  "white-circle",
  "white-lines",
] as const;
export type StarMapTheme = (typeof STAR_MAP_THEMES)[number];

export type PersonalizationStarMap = {
  kind: "star-map";
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm, optional
  lat: number;
  lon: number;
  locationLabel: string;
  title: string;
  message?: string;
  theme?: StarMapTheme; // defaults to "galaxy" when omitted
};

export type PersonalizationPetPortrait = {
  kind: "pet-portrait";
  photoUrl: string;
  petName: string;
  note?: string;
};

// Not personalized -- a ready-made lit frame. The kind is kept anyway so the
// checkout's "personalization matches product" guard and the admin order
// page's per-product branch work the same way for every product.
export type PersonalizationCuadroJesus = {
  kind: "cuadro-jesus";
};

// Tarjetas aromáticas (lib/retrato.ts). Son las "propiedades del artículo":
// se ven en el panel y en el email al operador. Diseños hechos de antemano
// (sin nombre): solo pack + diseño.
export type PersonalizationRetratoMascota = {
  kind: "tarjetas-aromaticas";
  sku: "RETRATO-8" | "RETRATO-4";
  design: string; // id de DESIGNS, p. ej. "teckel" o "gato-negro"
  // Solo en los pedidos de la preventa (hasta el 16 dic 2026), que tenían la
  // casilla "Entiendo que es una preventa...".
  preorderAccepted?: true;
};

export type Personalization =
  | PersonalizationStarMap
  | PersonalizationPetPortrait
  | PersonalizationCuadroJesus
  | PersonalizationRetratoMascota;

export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  active: boolean;
  created_at: string;
}

export interface ProductVariantRow {
  id: string;
  product_id: string;
  label: string;
  price_cents: number;
  currency: string;
  stripe_price_id: string | null;
  gelato_product_uid: string | null;
  sku?: string | null; // migración 0009
  active: boolean;
  created_at: string;
}

export interface OrderRow {
  id: string;
  order_number: string;
  product_id: string;
  variant_id: string;
  status: OrderStatus;
  personalization: Personalization;
  print_file_url: string | null;
  customer_email: string | null;
  customer_name: string | null;
  shipping_address: Record<string, unknown> | null;
  amount_total_cents: number | null;
  currency: string | null;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  gelato_order_id: string | null;
  gelato_status: string | null;
  notes: string | null;
  created_at: string;
  paid_at: string | null;
  sent_to_gelato_at: string | null;
  fulfilled_at: string | null;
  // Customer emails (migration 0004); null until sent.
  confirmation_email_sent_at: string | null;
  processing_email_sent_at: string | null;
  shipped_email_sent_at: string | null;
  // Accepted offers by email in the order form (migration 0013): when, and
  // the exact wording shown. Null = no consent.
  marketing_consent_at?: string | null;
  marketing_consent_text?: string | null;
  // Migration 0006.
  payment_method: "card" | "cod";
  customer_phone: string | null;
}

export type CustomerEmailKind = "confirmation" | "processing" | "shipped";
