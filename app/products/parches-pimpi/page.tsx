import PimpiProductClient from "@/components/pimpi/PimpiProductClient";
import { lilita } from "@/lib/fonts";
import { PIMPI_BRAND, PIMPI_HERO } from "@/lib/pimpi";

// Pimpi landing (17 Dec 2026): reservation-only demand test, 7–11 Jan 2027.
// Everything on the page comes from lib/pimpi.ts.
export const metadata = {
  title: `${PIMPI_BRAND} · Parches de estrella para granos — Velle`,
  description: PIMPI_HERO.intro,
};

export default function PimpiPage() {
  return (
    <div className={lilita.variable}>
      <PimpiProductClient />
    </div>
  );
}
