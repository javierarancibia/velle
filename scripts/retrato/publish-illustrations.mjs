// Publica en la web las imágenes elegidas: las reduce, las pasa a webp y, si
// son ilustraciones, las apunta en lib/retratoIllustrations.json (la landing
// solo usa las que están ahí).
//
// Uso:
//   node scripts/retrato/publish-illustrations.mjs ilustracion labrador cartel scripts/retrato/out/ilustraciones/labrador/cartel-recraft-…png
//   node scripts/retrato/publish-illustrations.mjs foto coche scripts/retrato/out/fotos/coche-…png

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [kind, a, b, c] = process.argv.slice(2);
const MANIFEST = path.join("lib", "retratoIllustrations.json");

if (kind === "ilustracion") {
  const [subject, style, src] = [a, b, c];
  const dir = path.join("public", "retrato", "ilustraciones", subject);
  await mkdir(dir, { recursive: true });
  // 800 px de ancho basta para la vista previa (la tarjeta se ve a ~300 px).
  await sharp(src).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(dir, `${style}.webp`));
  const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  manifest[subject] = { ...(manifest[subject] ?? {}), [style]: `/retrato/ilustraciones/${subject}/${style}.webp` };
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`✓ ${subject}/${style}`);
} else if (kind === "foto") {
  const [scene, src] = [a, b];
  const dir = path.join("public", "retrato", "fotos");
  await mkdir(dir, { recursive: true });
  await sharp(src).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(dir, `${scene}.webp`));
  console.log(`✓ foto ${scene}`);
} else {
  console.log("Uso: publish-illustrations.mjs ilustracion <mascota> <estilo> <png> | foto <escena> <png>");
}
