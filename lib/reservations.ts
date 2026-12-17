import { PIMPI_BRAND, PIMPI_MARKETING_CONSENT_TEXT, PIMPI_PACKS, PIMPI_SLUG, isPimpiSku } from "./pimpi";
import { BRAND_NAME, MARKETING_CONSENT_TEXT, PACKS, RETRATO_SLUG, designById, isDesignId, isRetratoSku } from "./retrato";

// Productos que se pueden reservar sin pagar (17 dic 2026, migración 0016).
// El servidor toma de aquí el pack, el precio y el texto del consentimiento:
// el navegador solo manda el producto, el SKU y lo que eligió (details). Para
// añadir otro producto, una entrada más.
type Reservable = {
  brand: string;
  pack: (sku: string) => { label: string; priceCents: number } | null;
  consentText: string;
  // Comprueba lo elegido además del pack y devuelve lo que se guarda; null =
  // no válido. Sin esta función, el producto no lleva details.
  details?: (d: Record<string, string> | undefined) => Record<string, string> | null;
  // Lo elegido, en palabras, para el email y el WhatsApp ("Labrador").
  describe?: (d: Record<string, string>) => string;
};

export const RESERVABLE: Record<string, Reservable> = {
  [PIMPI_SLUG]: {
    brand: PIMPI_BRAND,
    pack: (sku) => (isPimpiSku(sku) ? { label: PIMPI_PACKS[sku].label, priceCents: PIMPI_PACKS[sku].priceCents } : null),
    consentText: PIMPI_MARKETING_CONSENT_TEXT,
  },
  [RETRATO_SLUG]: {
    brand: BRAND_NAME,
    pack: (sku) =>
      isRetratoSku(sku) ? { label: `${PACKS[sku].label} (${PACKS[sku].cards} tarjetas)`, priceCents: PACKS[sku].priceCents } : null,
    consentText: MARKETING_CONSENT_TEXT,
    details: (d) => (isDesignId(d?.design) ? { design: d.design } : null),
    describe: (d) => designById(d.design)?.label ?? d.design,
  },
};

export const RESERVABLE_SLUGS = Object.keys(RESERVABLE) as [string, ...string[]];
