import { Alfa_Slab_One, Cormorant_Garamond, Fraunces, Lilita_One, Yellowtail } from "next/font/google";

// Serif headings for the cuadro pages (home + product), to match the
// devotional look of its creatives -- the rest of the store stays on Geist.
// Declared once here: next/font fails when two modules load the same font.
export const cormorant = Cormorant_Garamond({
  variable: "--font-cuadro-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

// Preventa de tarjetas aromáticas: tipografías de la landing y de las
// tarjetas (el nombre de la mascota se escribe con ellas, no con IA).
//   Fraunces: títulos de la landing y sello postal
//   Alfa Slab One: etiqueta de viaje y póster retro
//   Yellowtail: rótulo a mano del cartel años 50

export const fraunces = Fraunces({
  variable: "--font-retrato-serif",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  style: ["normal", "italic"],
});

export const alfaSlab = Alfa_Slab_One({
  variable: "--font-retrato-slab",
  subsets: ["latin"],
  weight: "400",
});

export const yellowtail = Yellowtail({
  variable: "--font-retrato-script",
  subsets: ["latin"],
  weight: "400",
});

// Pimpi (17 dic 2026): titulares redondos y gruesos de la landing.
export const lilita = Lilita_One({
  variable: "--font-pimpi-display",
  // latin-ext: el logo usa la i sin punto (ı) y pone una estrella encima.
  subsets: ["latin", "latin-ext"],
  weight: "400",
});
