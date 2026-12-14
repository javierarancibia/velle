import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import RetratoProductClient from "@/components/retrato/RetratoProductClient";
import { getActiveVariantsByProduct, getProductBySlug } from "@/lib/db";
import { alfaSlab, fraunces, yellowtail } from "@/lib/fonts";
import { BRAND_NAME, PHOTOS, RETRATO_SLUG } from "@/lib/retrato";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `${BRAND_NAME} · Primera edición en preventa — Velle`,
  description:
    "Ambientadores aromáticos con retratos de época de tu raza de perro o de tu gato, vestidos de personaje. Hechos a mano bajo pedido. Preventa: envío a partir del 9 de febrero.",
};

export default async function TarjetasAromaticasPage() {
  const product = await getProductBySlug(RETRATO_SLUG);
  if (!product) notFound();
  const variants = (await getActiveVariantsByProduct(product.id)).filter(
    (v) => v.sku === "RETRATO-8" || v.sku === "RETRATO-4"
  );
  if (!variants.length) notFound();

  // Solo las fotos que ya existen (las imágenes llegan poco a poco).
  const photos = PHOTOS.filter((p) => existsSync(path.join(process.cwd(), "public/retrato/fotos", p.file))).map((p) => ({
    src: `/retrato/fotos/${p.file}`,
    alt: p.alt,
    where: p.where,
  }));

  return (
    <div className={`${fraunces.variable} ${alfaSlab.variable} ${yellowtail.variable}`}>
      <RetratoProductClient product={product} variants={variants} photos={photos} />
    </div>
  );
}
