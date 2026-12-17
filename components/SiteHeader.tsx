"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Landings de anuncios: cabecera solo con el logo, sin menú ni enlace a la
// portada, para que quien llega de Meta no se vaya a otro producto (velle.es
// también vende decoración religiosa). No hay carrito: se paga directamente.
const LANDING_PATHS = ["/products/tarjetas-aromaticas"];

// Páginas con marca propia y sin la cabecera de Velle (17 dic 2026, el dueño):
// Pimpi lleva su logo en la propia página.
const NO_HEADER_PATHS = ["/products/parches-pimpi"];

export default function SiteHeader() {
  const pathname = usePathname();
  const isLanding = LANDING_PATHS.includes(pathname);
  if (NO_HEADER_PATHS.includes(pathname)) return null;

  // eslint-disable-next-line @next/next/no-img-element
  const logo = <img src="/logo.png" alt="Velle" width={261} height={96} className="h-7 w-auto" />;

  return (
    <header className="border-b border-border">
      <div
        className={`mx-auto max-w-5xl px-6 py-5 flex items-center ${isLanding ? "justify-center" : "justify-between"}`}
      >
        {isLanding ? (
          logo
        ) : (
          <Link href="/" aria-label="Velle — inicio">
            {logo}
          </Link>
        )}
        {/* Star Map and Pet Portrait are off the nav while the store focuses on
            the cuadro; their pages still work by direct link. */}
        {isLanding ? null : (
          <nav className="flex gap-6 text-sm text-muted">
            <Link href="/products/cuadro-jesus" className="hover:text-foreground transition-colors">
              El cuadro
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
