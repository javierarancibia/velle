import { existsSync } from "node:fs";
import path from "node:path";
import RetratoProductClient from "@/components/retrato/RetratoProductClient";
import { alfaSlab, fraunces, yellowtail } from "@/lib/fonts";
import { BRAND_NAME, EDITION, eurES, isAngleId, isDesignId, PACKS, PHOTOS } from "@/lib/retrato";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `${BRAND_NAME} · Primera edición — Velle`,
  description: `Ambientadores aromáticos con retratos de época de tu raza de perro o de tu gato, vestidos de personaje. Desde ${eurES(PACKS["RETRATO-4"].priceCents)} con envío gratis. Resérvalas sin pagar: primera edición a partir del ${EDITION.shipFromShort}.`,
};

export default async function TarjetasAromaticasPage({
  searchParams,
}: {
  searchParams: Promise<{ angulo?: string | string[]; raza?: string | string[] }>;
}) {
  // ?angulo=raza|regalo|olor cambia el titular según el anuncio;
  // ?raza=teckel (un id de DESIGNS) deja ese diseño ya elegido.
  const { angulo, raza } = await searchParams;
  const angle = isAngleId(angulo) ? angulo : "raza";
  const initialDesign = isDesignId(raza) ? raza : null;

  // Reserva sin pagar (17 dic 2026): los packs y precios salen de lib/retrato.ts.
  // Solo las fotos que ya existen (las imágenes llegan poco a poco).
  const photos = PHOTOS.filter((p) => existsSync(path.join(process.cwd(), "public/retrato/fotos", p.file))).map((p) => ({
    src: `/retrato/fotos/${p.file}`,
    alt: p.alt,
    where: p.where,
    benefit: p.benefit,
  }));

  return (
    <div className={`${fraunces.variable} ${alfaSlab.variable} ${yellowtail.variable}`}>
      <RetratoProductClient photos={photos} angle={angle} initialDesign={initialDesign} />
    </div>
  );
}
