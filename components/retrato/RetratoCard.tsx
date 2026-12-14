import Image from "next/image";
import type { CardStyleId } from "@/lib/retrato";

// Una tarjeta del pack, dibujada en HTML/CSS: el marco, los colores y el
// nombre son código, y solo la ilustración de la mascota es una imagen (IA).
// Así el nombre sale siempre exacto, la vista previa es instantánea y la misma
// plantilla servirá para las hojas de impresión.
//
// Forma: rectángulo con esquinas redondeadas y agujero para el cordón arriba
// (nunca silueta de pino). Proporción 7 × 11 cm. Los tamaños van en cqw
// (ancho de la tarjeta), así la tarjeta escala igual en cualquier tamaño.

export const CARD_PALETTE = {
  cream: "#f4e8cf",
  ink: "#2b2420",
  red: "#b5432c",
  mustard: "#e0a33a",
  teal: "#2f5d62",
  kraft: "#d9bb8c",
  brown: "#5a3b22",
};

interface Props {
  style: CardStyleId;
  petName: string;
  illustration: string | null; // ruta en /public o null → marcador de posición
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

// El nombre se encoge si es largo (máximo 12 caracteres).
function nameSize(name: string, base: number, perChar: number): string {
  const len = Math.max(name.length, 4);
  return `${Math.min(base, perChar / len)}cqw`;
}

// Agujero del cordón: una máscara que deja ver lo que haya detrás.
const HOLE_MASK = "radial-gradient(circle at 50% 6.5%, transparent 4.2cqw, #000 4.4cqw)";

function Illustration({ src, alt, priority, sizes }: { src: string | null; alt: string; priority?: boolean; sizes?: string }) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[2cqw] bg-black/5 text-center">
        <svg viewBox="0 0 64 64" className="w-[22cqw] opacity-40" fill="currentColor" aria-hidden>
          <ellipse cx="32" cy="42" rx="13" ry="11" />
          <ellipse cx="16" cy="26" rx="6" ry="8" />
          <ellipse cx="27" cy="17" rx="6" ry="8" />
          <ellipse cx="38" cy="17" rx="6" ry="8" />
          <ellipse cx="49" cy="26" rx="6" ry="8" />
        </svg>
        <span className="text-[3.6cqw] opacity-60 px-[6cqw]">Ilustración en preparación</span>
      </div>
    );
  }
  return <Image src={src} alt={alt} fill priority={priority} sizes={sizes ?? "(max-width: 768px) 80vw, 400px"} className="object-cover" />;
}

export default function RetratoCard({ style, petName, illustration, alt, priority, sizes, className }: Props) {
  const name = petName.trim() || "Tu mascota";
  const P = CARD_PALETTE;
  const base = "relative w-full aspect-[7/11] overflow-hidden rounded-[7cqw] shadow-[0_6px_24px_rgba(43,36,32,0.18)]";
  const frame = { containerType: "inline-size" as const, WebkitMask: HOLE_MASK, mask: HOLE_MASK };
  const ill = <Illustration src={illustration} alt={alt} priority={priority} sizes={sizes} />;

  // ── Cartel años 50: sol radiante, arco con la ilustración, cinta roja con el nombre a mano.
  if (style === "cartel") {
    return (
      <div className={`${className ?? ""}`} style={{ containerType: "inline-size" }}>
        <div className={base} style={{ ...frame, background: P.cream, color: P.ink }}>
          <div
            className="absolute inset-0"
            style={{ background: `repeating-conic-gradient(from 0deg at 50% 42%, ${P.mustard}33 0deg 7deg, transparent 7deg 14deg)` }}
          />
          <div className="absolute left-[11%] right-[11%] top-[15%] h-[55%] overflow-hidden rounded-t-full border-[1.2cqw]" style={{ borderColor: P.ink }}>
            {ill}
          </div>
          <div className="absolute left-[5%] right-[5%] top-[70%] py-[2.5cqw] text-center" style={{ background: P.red, color: P.cream }}>
            <span className="block leading-none" style={{ fontFamily: "var(--font-retrato-script)", fontSize: nameSize(name, 17, 80) }}>
              {name}
            </span>
          </div>
          <p className="absolute bottom-[5.5%] inset-x-0 text-center uppercase tracking-[0.3em] text-[3.2cqw]" style={{ fontFamily: "var(--font-retrato-serif)" }}>
            Algodón limpio
          </p>
        </div>
      </div>
    );
  }

  // ── Sello postal: tarjeta verde con un sello de bordes dentados y el nombre en cursiva.
  if (style === "sello") {
    // Dientes del sello: agujeros solo en el borde (capa 2) + el interior
    // macizo (capa 1); las dos capas de la máscara se suman.
    const perforation =
      "linear-gradient(#000 0 0) center / calc(100% - 5.2cqw) calc(100% - 5.2cqw) no-repeat, " +
      "radial-gradient(circle at 2.6cqw 2.6cqw, transparent 1.4cqw, #000 1.5cqw) -2.6cqw -2.6cqw / 5.2cqw 5.2cqw";
    return (
      <div className={className} style={{ containerType: "inline-size" }}>
        <div className={base} style={{ ...frame, background: P.teal, color: P.cream }}>
          <div
            className="absolute left-[14%] right-[14%] top-[15%] aspect-[4/5] p-[3.5cqw]"
            style={{ background: P.cream, WebkitMask: perforation, mask: perforation }}
          >
            <div className="relative h-full w-full overflow-hidden border-[0.6cqw]" style={{ borderColor: P.ink }}>
              {ill}
              <span
                className="absolute right-[3cqw] top-[2cqw] rounded-full px-[2cqw] text-[4cqw] font-semibold"
                style={{ background: P.cream, color: P.ink, fontFamily: "var(--font-retrato-serif)" }}
              >
                Nº1
              </span>
            </div>
          </div>
          <p
            className="absolute inset-x-0 top-[76%] text-center italic leading-none"
            style={{ fontFamily: "var(--font-retrato-serif)", fontWeight: 600, fontSize: nameSize(name, 13, 64) }}
          >
            {name}
          </p>
          <p className="absolute bottom-[5.5%] inset-x-0 text-center uppercase tracking-[0.3em] text-[3cqw] opacity-80" style={{ fontFamily: "var(--font-retrato-serif)" }}>
            Correo perfumado · Algodón limpio
          </p>
        </div>
      </div>
    );
  }

  // ── Etiqueta de viaje: papel kraft, refuerzo del agujero, "Equipaje de" + nombre en letra de molde.
  if (style === "etiqueta") {
    return (
      <div className={className} style={{ containerType: "inline-size" }}>
        <div className={base} style={{ ...frame, background: P.kraft, color: P.brown }}>
          <div className="absolute left-1/2 top-[6.5%] h-[13cqw] w-[13cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.4cqw]" style={{ borderColor: P.cream }} />
          <div className="absolute inset-[4cqw] rounded-[4cqw] border-[0.6cqw] border-dashed" style={{ borderColor: P.brown }} />
          <p className="absolute inset-x-0 top-[15.5%] text-center uppercase tracking-[0.35em] text-[3.4cqw]" style={{ fontFamily: "var(--font-retrato-serif)", fontWeight: 600 }}>
            Equipaje de
          </p>
          <p className="absolute inset-x-[8%] top-[20%] text-center uppercase leading-none" style={{ fontFamily: "var(--font-retrato-slab)", fontSize: nameSize(name, 14, 75) }}>
            {name}
          </p>
          <div className="absolute left-[13%] right-[13%] top-[33%] h-[50%] overflow-hidden rounded-[50%] border-[1cqw]" style={{ borderColor: P.brown }}>
            {ill}
          </div>
          <p className="absolute bottom-[6.5%] inset-x-0 text-center uppercase tracking-[0.25em] text-[3.2cqw]" style={{ fontFamily: "var(--font-retrato-serif)", fontWeight: 600 }}>
            Destino: casa
          </p>
        </div>
      </div>
    );
  }

  // ── Póster retro: bloque de color, nombre enorme arriba, ilustración a sangre abajo.
  return (
    <div className={className} style={{ containerType: "inline-size" }}>
      <div className={base} style={{ ...frame, background: P.mustard, color: P.ink }}>
        <p className="absolute inset-x-[7%] top-[14%] text-center uppercase leading-[0.9]" style={{ fontFamily: "var(--font-retrato-slab)", fontSize: nameSize(name, 17, 88), color: P.red }}>
          {name}
        </p>
        <div className="absolute inset-x-[7%] top-[29%] bottom-[11%] overflow-hidden rounded-[3cqw] border-[1cqw]" style={{ borderColor: P.ink }}>
          {ill}
        </div>
        <p className="absolute bottom-[4.5%] inset-x-0 text-center uppercase tracking-[0.3em] text-[3cqw]" style={{ fontFamily: "var(--font-retrato-serif)", fontWeight: 600 }}>
          Algodón limpio
        </p>
      </div>
    </div>
  );
}
