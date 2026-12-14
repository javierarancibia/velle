// Genera imágenes del "Retrato de tu mascota" con la API de fal.ai.
//
// Uso (desde la raíz del repo; FAL_KEY en .env.local):
//   node --env-file=.env.local scripts/retrato/fal-generate.mjs ilustraciones --mascotas labrador --estilos cartel,sello --modelo recraft --n 1
//   node --env-file=.env.local scripts/retrato/fal-generate.mjs fotos --escena coche --tarjetas ruta1.png[,ruta2.png] --n 2
//   Añade --prueba para ver los prompts y el coste estimado sin gastar nada.
//
// Los resultados quedan en scripts/retrato/out/ (fuera de git). Los elegidos
// se publican con publish-illustrations.mjs.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { illustrationPrompt, SCENES, STYLES, SUBJECTS } from "./prompts.mjs";

const OUT = path.join("scripts", "retrato", "out");

// Modelos (precios de fal a 14 dic 2026, por imagen).
const MODELS = {
  recraft: { id: "fal-ai/recraft/v4.1/pro/text-to-image", price: 0.21, input: () => ({ image_size: "portrait_4_3" }) },
  seedream: { id: "bytedance/seedream/v5/pro/text-to-image", price: 0.0675, input: () => ({ image_size: { width: 1024, height: 1280 }, output_format: "png" }) },
  nanobanana: { id: "fal-ai/nano-banana-pro", price: 0.15, input: () => ({ aspect_ratio: "4:5", resolution: "1K", output_format: "png" }) },
};
const EDIT_MODEL = { id: "bytedance/seedream/v5.5/edit", price: 0.054 };

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
}
const DRY = process.argv.includes("--prueba");

async function falRun(endpoint, input) {
  const key = process.env.FAL_KEY;
  if (!key) throw new Error("Falta FAL_KEY en .env.local");
  const headers = { Authorization: `Key ${key}`, "Content-Type": "application/json" };
  const submit = await fetch(`https://queue.fal.run/${endpoint}`, { method: "POST", headers, body: JSON.stringify(input) });
  if (!submit.ok) throw new Error(`fal ${submit.status}: ${await submit.text()}`);
  const { status_url, response_url } = await submit.json();
  // Espera a que termine (cola de fal).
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

async function save(url, file) {
  await mkdir(path.dirname(file), { recursive: true });
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  await writeFile(file, buf);
  console.log("  ✓", file);
}

async function toDataUri(file) {
  const ext = path.extname(file).slice(1).toLowerCase();
  const mime = ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "webp" ? "image/webp" : "image/png";
  return `data:${mime};base64,${(await readFile(file)).toString("base64")}`;
}

const stamp = () => new Date().toISOString().slice(11, 19).replaceAll(":", "");

async function illustrations() {
  const subjects = (arg("mascotas", "labrador") === "todas" ? Object.keys(SUBJECTS) : arg("mascotas", "labrador").split(","));
  const styles = (arg("estilos", "todos") === "todos" ? Object.keys(STYLES) : arg("estilos").split(","));
  const modelName = arg("modelo", "recraft");
  const model = MODELS[modelName];
  if (!model) throw new Error(`Modelo desconocido: ${modelName} (${Object.keys(MODELS).join(", ")})`);
  const n = Number(arg("n", "1"));
  const total = subjects.length * styles.length * n;
  console.log(`${total} imágenes con ${modelName} ≈ ${(total * model.price).toFixed(2)} $`);

  for (const subject of subjects) {
    for (const style of styles) {
      const prompt = illustrationPrompt(subject, style);
      if (DRY) {
        console.log(`\n[${subject}/${style}] ${prompt}`);
        continue;
      }
      for (let i = 0; i < n; i++) {
        console.log(`${subject}/${style} (${i + 1}/${n})…`);
        const images = await falRun(model.id, { prompt, ...model.input() });
        await save(images[0].url, path.join(OUT, "ilustraciones", subject, `${style}-${modelName}-${stamp()}-${i + 1}.png`));
      }
    }
  }
}

async function photos() {
  const scene = arg("escena");
  const cards = (arg("tarjetas", "") || "").split(",").filter(Boolean);
  if (!SCENES[scene]) throw new Error(`Escena desconocida: ${scene} (${Object.keys(SCENES).join(", ")})`);
  if (!cards.length) throw new Error("Pasa --tarjetas con el PNG de la tarjeta montada");
  const n = Number(arg("n", "1"));
  console.log(`${n} foto(s) de ${scene} ≈ ${(n * (EDIT_MODEL.price + 0.012 * cards.length)).toFixed(2)} $`);
  if (DRY) return console.log(SCENES[scene]);
  const image_urls = await Promise.all(cards.map(toDataUri));
  const images = await falRun(EDIT_MODEL.id, {
    prompt: SCENES[scene],
    image_urls,
    image_size: { width: 1440, height: 1440 },
    num_images: n,
    output_format: "png",
  });
  for (const [i, img] of images.entries()) await save(img.url, path.join(OUT, "fotos", `${scene}-${stamp()}-${i + 1}.png`));
}

const cmd = process.argv[2];
if (cmd === "ilustraciones") await illustrations();
else if (cmd === "fotos") await photos();
else console.log("Uso: fal-generate.mjs ilustraciones|fotos [opciones]  (ver comentario al principio)");
