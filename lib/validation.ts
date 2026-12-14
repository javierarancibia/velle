import { z } from "zod";
import { STAR_MAP_THEMES } from "./types";
import { CAT_COLORS, DOG_BREEDS, OTHER_BREED_ID, PET_NAME_MAX, PET_NAME_PATTERN } from "./retrato";

export const starMapPersonalizationSchema = z.object({
  kind: z.literal("star-map"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD"),
  time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Expected HH:mm")
    .optional(),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  locationLabel: z.string().min(1).max(200),
  title: z.string().min(1).max(80),
  message: z.string().max(300).optional(),
  theme: z.enum(STAR_MAP_THEMES).optional(),
});

export const petPortraitPersonalizationSchema = z.object({
  kind: z.literal("pet-portrait"),
  photoUrl: z.string().url(),
  petName: z.string().min(1).max(80),
  note: z.string().max(300).optional(),
});

export const cuadroJesusPersonalizationSchema = z.object({
  kind: z.literal("cuadro-jesus"),
});

// Retrato de tu mascota: las mismas reglas que la landing, comprobadas otra
// vez en el servidor (nunca nos fiamos solo del navegador).
const dogBreedIds = DOG_BREEDS.map((b) => b.id) as [string, ...string[]];
const catColorIds = CAT_COLORS.map((c) => c.id) as [string, ...string[]];

export const retratoMascotaPersonalizationSchema = z
  .object({
    kind: z.literal("retrato-mascota"),
    sku: z.enum(["RETRATO-8", "RETRATO-4"]),
    petType: z.enum(["perro", "gato"]),
    breed: z.enum(dogBreedIds).optional(),
    color: z.enum(catColorIds).optional(),
    description: z.string().trim().max(200).optional(),
    petName: z.string().trim().min(1).max(PET_NAME_MAX).regex(PET_NAME_PATTERN),
    preorderAccepted: z.literal(true),
  })
  .superRefine((p, ctx) => {
    if (p.petType === "perro" && !p.breed) ctx.addIssue({ code: "custom", path: ["breed"], message: "Elige la raza" });
    if (p.petType === "gato" && !p.color) ctx.addIssue({ code: "custom", path: ["color"], message: "Elige el color" });
    if (p.petType === "perro" && p.breed === OTHER_BREED_ID && (p.description ?? "").length < 3) {
      ctx.addIssue({ code: "custom", path: ["description"], message: "Describe a tu perro" });
    }
  })
  // Solo se guarda lo que corresponde a la mascota elegida.
  .transform((p) => ({
    ...p,
    breed: p.petType === "perro" ? p.breed : undefined,
    color: p.petType === "gato" ? p.color : undefined,
    description: p.petType === "perro" && p.breed === OTHER_BREED_ID ? p.description : undefined,
  }));

export const personalizationSchema = z.discriminatedUnion("kind", [
  starMapPersonalizationSchema,
  petPortraitPersonalizationSchema,
  cuadroJesusPersonalizationSchema,
  retratoMascotaPersonalizationSchema,
]);

export const checkoutRequestSchema = z.object({
  productSlug: z.enum(["star-map", "pet-portrait", "cuadro-jesus", "retrato-mascota"]),
  variantId: z.string().uuid(),
  personalization: personalizationSchema,
});

// Spanish phone for cash-on-delivery orders: 9 digits starting 6/7/8/9,
// with or without +34 / 0034 and spaces, dots or dashes. Returns +34XXXXXXXXX.
export function normalizeSpanishPhone(raw: string): string | null {
  const digits = raw.replace(/[\s.\-()]/g, "").replace(/^(\+34|0034)/, "");
  return /^[6789]\d{8}$/.test(digits) ? `+34${digits}` : null;
}

// Cash on delivery (cuadro only, Spain only). `website` is a honeypot: real
// people never see it, so any value means a bot.
export const codOrderRequestSchema = z.object({
  variantId: z.string().uuid(),
  name: z.string().trim().min(3).max(120),
  phone: z
    .string()
    .trim()
    .refine((v) => normalizeSpanishPhone(v) !== null, "Teléfono no válido"),
  // Optional since 23 Nov 2026: the order is confirmed by WhatsApp, and many
  // buyers are older people buying for family. Empty means no email.
  email: z.union([z.literal(""), z.string().trim().email().max(200)]).optional(),
  line1: z.string().trim().min(3).max(200),
  line2: z.string().trim().max(200).optional(),
  // Spanish postcodes 01–52, minus Ceuta (51) and Melilla (52): the warehouse
  // doesn't ship there (19 Nov 2026). Baleares (07) and Canarias (35, 38) are in.
  postalCode: z.string().trim().regex(/^(0[1-9]|[1-4]\d|50)\d{3}$/, "Código postal no válido"),
  city: z.string().trim().min(2).max(100),
  province: z.string().trim().max(100).optional(),
  website: z.string().max(0).optional(),
  // The buyer took the pack offered inside the form (20 Nov 2026), so we can
  // count how often the upgrade works.
  upgraded: z.boolean().optional(),
});
export type CodOrderRequest = z.infer<typeof codOrderRequestSchema>;
