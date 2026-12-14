import Image from "next/image";
import { CARD_STYLES, type CardStyleId } from "@/lib/retrato";

// Una tarjeta del pack, dibujada en HTML/CSS: el borde, la placa y los textos
// son código, y solo la ilustración del personaje es una imagen (IA). Así el
// texto sale siempre exacto y la misma plantilla sirve para imprimir.
//
// Plantilla única para los 4 personajes (14 dic 2026): ilustración a sangre
// dentro de un borde fino color crema, placa abajo con el nombre del personaje
// y la raza (sin el aroma, que puede cambiar). Forma: rectángulo con esquinas redondeadas y agujero para el
// cordón arriba (nunca silueta de pino). Proporción 7 × 11 cm. Los tamaños van
// en cqw (ancho de la tarjeta), así escala igual en cualquier tamaño.

const CREAM = "#f4ead6";
const INK = "#2b2420";

interface Props {
  style: CardStyleId;
  title: string; // la raza, p. ej. "Labrador"
  illustration: string | null; // ruta en /public o null → marcador de posición
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

// Agujero del cordón: una máscara que deja ver lo que haya detrás.
const HOLE_MASK = "radial-gradient(circle at 50% 4.6%, transparent 3.2cqw, #000 3.4cqw)";

export default function RetratoCard({ style, title, illustration, alt, priority, sizes, className }: Props) {
  const character = CARD_STYLES.find((s) => s.id === style)?.label ?? "";

  return (
    <div className={className} style={{ containerType: "inline-size" }}>
      <div
        className="relative w-full aspect-[7/11] overflow-hidden rounded-[7cqw] shadow-[0_6px_24px_rgba(43,36,32,0.22)]"
        style={{ background: CREAM, color: INK, WebkitMask: HOLE_MASK, mask: HOLE_MASK }}
      >
        {/* Ilustración a sangre dentro del borde crema */}
        <div className="absolute left-[4.5cqw] right-[4.5cqw] top-[14cqw] bottom-[27cqw] overflow-hidden rounded-[4cqw]">
          {illustration ? (
            <Image src={illustration} alt={alt} fill priority={priority} sizes={sizes ?? "(max-width: 768px) 80vw, 400px"} className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[2cqw] bg-black/10 text-center">
              <svg viewBox="0 0 64 64" className="w-[22cqw] opacity-40" fill="currentColor" aria-hidden>
                <ellipse cx="32" cy="42" rx="13" ry="11" />
                <ellipse cx="16" cy="26" rx="6" ry="8" />
                <ellipse cx="27" cy="17" rx="6" ry="8" />
                <ellipse cx="38" cy="17" rx="6" ry="8" />
                <ellipse cx="49" cy="26" rx="6" ry="8" />
              </svg>
              <span className="text-[3.6cqw] opacity-60 px-[6cqw]">Ilustración en preparación</span>
            </div>
          )}
        </div>

        {/* Placa: personaje + raza, entre dos filetes finos */}
        <div className="absolute inset-x-[8cqw] bottom-[5cqw] h-[19cqw] flex flex-col items-center justify-center border-y-[0.5cqw] text-center" style={{ borderColor: INK }}>
          <p className="italic leading-none" style={{ fontFamily: "var(--font-retrato-serif), Georgia, serif", fontWeight: 600, fontSize: character.length > 14 ? "7.4cqw" : "8.6cqw" }}>
            {character}
          </p>
          <p className="mt-[1.8cqw] uppercase tracking-[0.25em] text-[3cqw]" style={{ fontFamily: "var(--font-retrato-serif), Georgia, serif" }}>
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
