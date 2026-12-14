// Prompts de las ilustraciones del "Retrato de tu mascota".
//
// La ilustración va SIN texto ni marco: el marco, los colores de fondo y el
// nombre los pone la plantilla (components/retrato/RetratoCard.tsx). Por eso
// cada prompt pide "no text, no border" y deja aire alrededor del animal.
//
// Para añadir una raza: una línea en SUBJECTS (mismo id que lib/retrato.ts;
// los gatos van como "gato-{color}").

export const SUBJECTS = {
  labrador: "a yellow Labrador Retriever dog with a friendly expression",
  "bulldog-frances": "a fawn French Bulldog with a dark mask and big upright bat ears",
  teckel: "a smooth-haired red Dachshund (teckel) with long body, short legs and floppy ears",
  "border-collie": "a black and white Border Collie with a white blaze and alert eyes",
  otra: "a friendly medium-sized mixed-breed dog, tan with a white chest",
  "gato-atigrado": "a brown tabby cat with classic striped markings",
  "gato-negro": "a sleek black cat with amber eyes",
  "gato-blanco": "a fluffy white cat with pale green eyes",
  "gato-naranja": "an orange ginger tabby cat",
  "gato-tricolor": "a calico cat with white, orange and black patches",
  "gato-gris": "a blue-grey short-haired cat with copper eyes",
};

// Un bloque de estilo por tarjeta del pack. Paleta común: crema, mostaza,
// rojo ladrillo, verde azulado y tinta cálida (igual que la plantilla).
export const STYLES = {
  cartel:
    "1950s mid-century advertising poster illustration, gouache and screen-print texture, slightly faded colours, cheerful three-quarter pose, head and chest, soft mustard sunburst behind, palette of cream, mustard yellow, brick red, deep teal and warm black ink",
  sello:
    "vintage engraved postage stamp portrait, fine intaglio line engraving with cross-hatching, head and shoulders in profile-three-quarter view, mostly deep teal ink on cream paper with a subtle brick red accent, classic philatelic look",
  etiqueta:
    "1930s travel luggage label illustration, art deco lithograph with flat colours and grainy paper texture, the pet sitting proudly and looking at the viewer, palette of kraft brown, cream, rust red and sea blue",
  poster:
    "1970s retro poster illustration, bold simplified flat shapes with soft grain, joyful full-body pose, warm palette of mustard, burnt orange, brick red and teal",
};

const COMMON =
  "centred subject with generous margin, plain simple background, absolutely no text, no letters, no numbers, no logo, no border, no frame, no watermark";

export function illustrationPrompt(subject, style) {
  const s = SUBJECTS[subject];
  const st = STYLES[style];
  if (!s) throw new Error(`Mascota desconocida: ${subject}`);
  if (!st) throw new Error(`Estilo desconocido: ${style}`);
  return `${st}. Subject: ${s}. ${COMMON}.`;
}

// Fotos de la landing: se le pasa a la IA la tarjeta ya montada (PNG de la
// plantilla, con el nombre real) y se le pide colocarla en la escena tal cual.
const KEEP = "Use the provided card image exactly as it is: same artwork, same name text, same colours and rounded-rectangle shape with a small hole and a thin cord at the top. Do not redraw or change the card. Photorealistic, natural light, shallow depth of field, warm and cosy, Spain, no extra text.";

export const SCENES = {
  coche: `A small printed air-freshener card hanging by its cord from a car's rear-view mirror, seen from the passenger seat, sunny Spanish street blurred through the windscreen. ${KEEP}`,
  armario: `A small printed scented card hanging from a wooden hanger rail inside an open wardrobe among neatly hung linen shirts and knitwear. ${KEEP}`,
  recibidor: `A small printed scented card hanging from a coat hook in a bright Mediterranean entryway, a dog lead and a straw hat on the next hooks. ${KEEP}`,
  pack: `Flat lay on a warm linen tablecloth: the printed scented cards in four vintage styles fanned out next to a kraft paper envelope with a wax seal, a sprig of dried flowers. Top-down view. ${KEEP.replace("the provided card image", "the provided card images")}`,
  regalo: `A kraft paper envelope with the printed scented cards peeking out, tied with twine, on a wooden table beside a coffee cup, soft morning light. ${KEEP.replace("the provided card image", "the provided card images")}`,
};
