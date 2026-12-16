// Prompts de las ilustraciones del "Retrato de tu mascota".
//
// Colección "personajes" (elegida el 14 dic 2026): retratos de perros y gatos
// vestidos como personajes, al estilo de la ilustración antigua y el óleo
// clásico. Prompts originales: no se copia ninguna obra ni se imita una firma.
//
// La ilustración va SIN texto ni marco: el borde y la placa con el nombre del
// personaje los pone la plantilla (components/retrato/RetratoCard.tsx).
//
// Para añadir un diseño: una línea en SUBJECTS (mismo id que DESIGNS en
// lib/retrato.ts). Para cambiar un personaje: su texto en STYLES y su nombre
// en CARD_STYLES (lib/retrato.ts).

export const SUBJECTS = {
  labrador: { kind: "dog", text: "a yellow Labrador Retriever with a kind, gentle expression" },
  teckel: { kind: "dog", text: "a smooth-haired red Dachshund (teckel) with a long muzzle and floppy ears" },
  "bulldog-frances": { kind: "dog", text: "a fawn French Bulldog with a dark mask and big upright bat ears" },
  "gato-atigrado": { kind: "cat", text: "a brown tabby cat with classic striped markings and green eyes" },
  "gato-negro": { kind: "cat", text: "a sleek black cat with amber eyes" },
  "gato-naranja": { kind: "cat", text: "an orange ginger tabby cat with golden eyes" },
};

// Los 4 personajes del pack (una tarjeta por personaje).
export const STYLES = {
  alpino:
    "Antique early-20th-century illustration, watercolour and coloured pencil on aged cream paper with soft vignette. Bust portrait in three-quarter profile of SUBJECT dressed as a country gentleman: green alpine felt hat with a feather and a small pine sprig, chunky green checked wool scarf, brown tweed jacket. Fine pencil hatching on the fur, muted earthy palette, gentle and dignified.",
  invierno:
    "Classical oil painting with rich visible brushstrokes, warm cosy vintage sitting room lit by an old table lamp, floral wallpaper. SUBJECT wearing a hand-knitted blue Fair Isle wool jumper and round black glasses, sitting at a wooden table and dunking a plain biscuit into a red and white striped mug. Warm, humorous, homely.",
  capitan:
    "Classical oil painting portrait, rich brushstrokes and old varnish glow. SUBJECT as a seasoned sea captain: navy wool peacoat with brass buttons, captain's cap, a coiled rope, stormy sea and a lighthouse in the background. Proud, warm, nautical palette of navy, cream and brass.",
  boina:
    "Vintage oil painting in warm Mediterranean light. SUBJECT wearing a classic flat beret and a brown corduroy waistcoat over a white shirt, sitting at a small café table on a sunny Spanish village terrace with a cup of coffee, whitewashed walls and bougainvillea behind. Charming, relaxed, nostalgic.",
};

export function illustrationPrompt(subject, style) {
  const s = SUBJECTS[subject];
  const st = STYLES[style];
  if (!s) throw new Error(`Diseño desconocido: ${subject} (${Object.keys(SUBJECTS).join(", ")})`);
  if (!st) throw new Error(`Personaje desconocido: ${style} (${Object.keys(STYLES).join(", ")})`);
  return `${st.replace("SUBJECT", s.text)} Anthropomorphic ${s.kind}, natural ${s.kind} anatomy for the head. Absolutely no text, no letters, no signature, no logo, no watermark, no frame.`;
}

// Fotos de la landing: se le pasa a la IA la tarjeta ya montada (PNG de la
// plantilla) y se le pide colocarla en la escena tal cual.
const KEEP = "Use the provided card image exactly as it is: same artwork, same title text, same colours and rounded-rectangle shape with a small hole and a thin cord at the top. Do not redraw or change the card. Photorealistic, natural light, shallow depth of field, warm and cosy, Spain, no extra text.";
const KEEP_MANY = KEEP.replace("the provided card image", "the provided card images");

export const SCENES = {
  coche: `A small printed air-freshener card hanging by its cord from a car's rear-view mirror, seen from the passenger seat, sunny Spanish street blurred through the windscreen. ${KEEP}`,
  // Anuncio 1a del test de enero (avatar "coche con perro", 16 dic 2026).
  "coche-labrador": `A small printed air-freshener card hanging by its cord from a car's rear-view mirror, in sharp focus in the foreground. In the back seat, softly out of focus, a happy, slightly wet yellow Labrador sits on a seat cover after a walk in the countryside, a few muddy paw prints on the cover. Seen from the front passenger seat. Sunny Spanish countryside through the windows. ${KEEP}`,
  armario: `A small printed scented card hanging from a wooden hanger rail inside an open wardrobe among neatly hung linen shirts and knitwear. ${KEEP}`,
  recibidor: `A small printed scented card hanging from a coat hook in a bright Mediterranean entryway, a dog lead and a straw hat on the next hooks. ${KEEP}`,
  pack: `Flat lay on a warm linen tablecloth: the printed scented cards fanned out next to a kraft paper envelope with a wax seal, a sprig of dried flowers. Top-down view. ${KEEP_MANY}`,
  regalo: `A kraft paper envelope with the printed scented cards peeking out, tied with twine, on a wooden table beside a coffee cup, soft morning light. ${KEEP_MANY}`,
};
