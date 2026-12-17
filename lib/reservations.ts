import { PIMPI_BRAND, PIMPI_MARKETING_CONSENT_TEXT, PIMPI_PACKS, PIMPI_SLUG, isPimpiSku } from "./pimpi";

// Productos que se pueden reservar sin pagar (17 dic 2026, migración 0016).
// El servidor toma de aquí el pack, el precio y el texto del consentimiento:
// el navegador solo manda el producto y el SKU. Para añadir otro producto,
// una entrada más.
type Reservable = {
  brand: string;
  pack: (sku: string) => { label: string; priceCents: number } | null;
  consentText: string;
};

export const RESERVABLE: Record<string, Reservable> = {
  [PIMPI_SLUG]: {
    brand: PIMPI_BRAND,
    pack: (sku) => (isPimpiSku(sku) ? { label: PIMPI_PACKS[sku].label, priceCents: PIMPI_PACKS[sku].priceCents } : null),
    consentText: PIMPI_MARKETING_CONSENT_TEXT,
  },
};

export const RESERVABLE_SLUGS = Object.keys(RESERVABLE) as [string, ...string[]];
