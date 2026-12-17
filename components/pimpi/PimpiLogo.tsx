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

export function Logo({ size = "text-6xl" }: { size?: string }) {
  return (
    <span
      role="img"
      aria-label="Pimpi"
      className={`inline-block -rotate-3 leading-none tracking-tight ${size}`}
      style={{ ...display, color: "white", textShadow: `0.05em 0.05em 0 ${C.ink}` }}
    >
      <span aria-hidden>
        P<StarI color={C.lime} />
        mp
        <StarI color={C.pink} />
      </span>
    </span>
  );
}
