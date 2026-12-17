// Fotos de Pimpi con fal.ai (17 dic 2026). Tipos de foto de los estáticos de
// Starface (flash, primer plano, fondos saturados), con lo nuestro: estrellas
// rosas, azul eléctrico y lima; nunca su amarillo, su cara sonriente ni sus
// textos. Personas siempre adultas (anuncios 18+).
//
// Uso (desde la raíz; FAL_KEY en .env.local):
//   node --env-file=.env.local scripts/pimpi/fal-pimpi.mjs --escenas cara,caja --n 2
//   Añade --prueba para ver prompts y coste sin gastar.
// Resultados en scripts/pimpi/out/ (fuera de git).

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.join("scripts", "pimpi", "out");
const MODEL = { id: "fal-ai/nano-banana-pro", price: 0.15 };

const STAR =
  "small hot-pink (#FF3D8B) five-point star-shaped hydrocolloid pimple patches, slightly glossy, thin and flat, with soft rounded points, stuck on the skin";
const LOOK =
  "Shot like a bold Gen-Z skincare brand ad: direct on-camera flash, crisp, saturated colours, playful and confident, real skin texture with visible pores, no retouching, no text, no logos, no watermark.";
const BOX =
  "a small rectangular hot-pink (#FF3D8B) cardboard box with the word \"Pimpi\" in chunky rounded white letters and a tiny lime-green (#C8F560) star next to the word";

export const SCENES = {
  cara: `Extreme close-up beauty portrait of a young adult woman in her early twenties, three ${STAR} on her cheek and chin, she smiles slightly at the camera, electric blue (#2340FF) seamless background. ${LOOK}`,
  "cara-chico": `Close-up portrait of a young adult man in his early twenties with messy hair, two ${STAR} on his forehead and jaw, relaxed grin, lime green (#C8F560) seamless background. ${LOOK}`,
  espejo: `Mirror selfie in a bright small bathroom, young adult woman in her twenties in an oversized hoodie holding her phone, three ${STAR} on her face, hair in a claw clip, playful expression, morning light plus phone flash. ${LOOK}`,
  caja: `Product flat lay from above: ${BOX} lying open next to a clear sheet of 32 ${STAR.replace(", stuck on the skin", "")} in two sizes on a white backing sheet, on an electric blue (#2340FF) background with hard flash shadows. ${LOOK}`,
  mano: `Macro close-up of a hand with short painted lime-green nails peeling one ${STAR.replace(", stuck on the skin", "")} off a white backing sheet full of pink stars, hot pink (#FF3D8B) background. ${LOOK}`,
  // Kit (17 dic 2026): caja + bolsa plana de 40 discos limpiadores amarillos (cúrcuma).
  kit: `Product flat lay from above on an electric blue (#2340FF) background with hard flash shadows: ${BOX}, next to a flat resealable pouch in lime green (#C8F560) with the word "Pimpi" in chunky rounded hot-pink letters, a few round textured yellow cotton cleansing pads spilling out of the pouch, and a white sheet of ${STAR.replace(", stuck on the skin", "")}. ${LOOK}`,
  disco: `Close-up of a young adult woman in her early twenties gently wiping her cheek with a round textured yellow cotton cleansing pad, eyes half closed, fresh relaxed expression, hair pulled back with a pink headband, hot pink (#FF3D8B) seamless background. ${LOOK}`,
  amigos: `Three young adult friends in their early twenties laughing together on a city street at night, each with one or two ${STAR} on their faces, candid, direct flash, colourful jackets. ${LOOK}`,
};

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
}

async function falRun(endpoint, input) {
  const key = process.env.FAL_KEY;
  if (!key) throw new Error("Falta FAL_KEY en .env.local");
  const headers = { Authorization: `Key ${key}`, "Content-Type": "application/json" };
  const submit = await fetch(`https://queue.fal.run/${endpoint}`, { method: "POST", headers, body: JSON.stringify(input) });
  if (!submit.ok) throw new Error(`fal ${submit.status}: ${await submit.text()}`);
  const { status_url, response_url } = await submit.json();
  for (let i = 0; i < 180; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const st = await (await fetch(status_url, { headers })).json();
    if (st.status === "COMPLETED") break;
    if (i === 179) throw new Error("fal: tiempo de espera agotado");
  }
  const res = await fetch(response_url, { headers });
  const json = await res.json();
  if (!res.ok || json.error || json.detail) throw new Error(`fal: ${JSON.stringify(json.error ?? json.detail ?? json)}`);
  return json.images ?? [];
}

const names = arg("escenas", Object.keys(SCENES).join(",")).split(",");
const n = Number(arg("n", "1"));
const ratio = arg("formato", "4:5");
console.log(`${names.length * n} imágenes ≈ ${(names.length * n * MODEL.price).toFixed(2)} $`);

await Promise.all(
  names.map(async (name) => {
    const prompt = SCENES[name];
    if (!prompt) throw new Error(`Escena desconocida: ${name}`);
    if (process.argv.includes("--prueba")) return console.log(`\n[${name}] ${prompt}`);
    const images = await falRun(MODEL.id, { prompt, num_images: n, aspect_ratio: ratio, resolution: "1K", output_format: "png" });
    await mkdir(OUT, { recursive: true });
    const stamp = new Date().toISOString().slice(11, 19).replaceAll(":", "");
    for (const [i, img] of images.entries()) {
      const file = path.join(OUT, `${name}-${stamp}-${i + 1}.png`);
      await writeFile(file, Buffer.from(await (await fetch(img.url)).arrayBuffer()));
      console.log("  ✓", file);
    }
  })
);
