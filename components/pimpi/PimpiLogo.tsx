import { PIMPI_COLORS as C } from "@/lib/pimpi";

// Pimpi's star and logo, shared by the landing and the ad statics.

const display = { fontFamily: "var(--font-pimpi-display), system-ui, sans-serif" };

export function Star({ size = 40, color = C.pink, className = "", style }: { size?: number; color?: string; className?: string; style?: React.CSSProperties }) {
  // Five-point star with rounded joins, like a cut patch.
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 6 L62 37 L95 38 L69 58 L78 91 L50 72 L22 91 L31 58 L5 38 L38 37 Z"
        fill={color}
        stroke={color}
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The Pimpi logo (17 Dec 2026): chunky white wordmark with a hard ink shadow,
// like a sticker, slightly tilted; the dots of both i's are stars (lime, pink).
// Sized by font-size: pass a text-* class.
function StarI({ color }: { color: string }) {
  return (
    <span className="relative inline-block">
      ı
      <svg viewBox="0 0 100 100" aria-hidden className="absolute left-1/2 -translate-x-1/2 top-[0.02em] w-[0.42em] h-[0.42em] rotate-12" style={{ filter: `drop-shadow(0.03em 0.03em 0 ${C.ink})` }}>
        <path d="M50 6 L62 37 L95 38 L69 58 L78 91 L50 72 L22 91 L31 58 L5 38 L38 37 Z" fill={color} stroke={color} strokeWidth="8" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

// color: the letters (white on dark backgrounds, blue on white ones).
// stars: the two i-dots; change them on a lime or pink background.
export function Logo({ size = "text-6xl", color = "white", stars = [C.lime, C.pink] }: { size?: string; color?: string; stars?: [string, string] }) {
  return (
    <span
      role="img"
      aria-label="Pimpi"
      className={`inline-block -rotate-3 leading-none tracking-tight ${size}`}
      style={{ ...display, color, textShadow: `0.05em 0.05em 0 ${C.ink}` }}
    >
      <span aria-hidden>
        P<StarI color={stars[0]} />
        mp
        <StarI color={stars[1]} />
      </span>
    </span>
  );
}

// A text with the logo in place of the word "Pimpi" (17 Dec 2026, the owner):
// "Kit Pimpi" → "Kit " + logo. The logo scales with the surrounding text.
export function BrandText({ text, color = "white", scale = "text-[1.25em]", stars }: { text: string; color?: string; scale?: string; stars?: [string, string] }) {
  const parts = text.split("Pimpi");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? <Logo size={scale} color={color} stars={stars} /> : null}
        </span>
      ))}
    </>
  );
}
