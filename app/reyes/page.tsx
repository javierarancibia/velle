import { notFound, redirect } from "next/navigation";
import CuadroJesusProductClient from "@/components/CuadroJesusProductClient";
import { isSaleVariant, SALE } from "@/lib/cuadroJesus";
import { getActiveVariantsByProduct, getProductBySlug } from "@/lib/db";
import { cormorant } from "@/lib/fonts";

// Reyes sale of the cuadro (17 Dec 2026; first planned for Christmas, moved
// to Reyes because Christmas delivery was too tight) for past customers, sent one by
// one on WhatsApp. Same page as /products/cuadro-jesus with the sale variants
// (migration 0014). Not indexed and not linked from the site. After
// SALE.endsAt the sale variants stop selling, so this page sends people to
// the regular one.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Rebaja de Reyes — Cuadro 'La Luz de Jesús' — Velle",
  description: "Rebaja de Reyes para nuestros clientes: el cuadro 'La Luz de Jesús' con envío gratis y pago al recibir.",
  robots: { index: false, follow: false },
};

export default async function ReyesPage() {
  if (new Date() > new Date(SALE.endsAt)) {
    redirect("/products/cuadro-jesus");
  }
  const product = await getProductBySlug("cuadro-jesus");
  if (!product) notFound();
  const variants = (await getActiveVariantsByProduct(product.id)).filter(isSaleVariant);
  if (!variants.length) notFound();

  return (
    <div className={cormorant.variable}>
      <CuadroJesusProductClient product={product} variants={variants} sale />
    </div>
  );
}
