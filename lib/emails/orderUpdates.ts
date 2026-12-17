import { BRAND_NAME, designById, EDITION, PACKS } from "../retrato";
import type { OrderRow } from "../types";
import { addressLines, emailLayout, esc, euros, firstName, H1, H2, LABEL, P, signOff, SITE, step } from "./shared";

// The two follow-up emails the operator sends by hand from /admin/clients:
// "we're preparing your order" and "your order has left our warehouse and is
// on its way". Same design as the confirmation (lib/emails/orderConfirmation.ts).
// Each has a cuadro and a tarjetas aromáticas version (17 Dec 2026), and
// pay-on-delivery orders say "confirmado" (not "pagado") plus the amount to
// have ready for the courier.

type Email = { subject: string; html: string; text: string };

// Everything that changes between the cuadro and the tarjetas.
function copyFor(order: OrderRow) {
  const p = order.personalization;
  const cod = order.payment_method === "cod";
  const total = euros(order.amount_total_cents, order.currency);
  const confirmedStep = cod ? "Pedido confirmado. ✓" : "Pedido confirmado y pagado. ✓";
  const payNote = cod && total ? `Recuerda tener a mano ${total} para pagar al repartidor cuando lo recibas.` : null;

  if (p.kind === "tarjetas-aromaticas") {
    const cards = PACKS[p.sku]?.cards;
    const design = designById(p.design)?.label ?? p.design;
    const what = `${cards ? `tus ${cards} tarjetas` : "tus tarjetas"} de ${design}`;
    return {
      confirmedStep,
      payNote,
      preparing: `Estamos preparando ${what} y embalándolas con mucho cuidado para que lleguen perfectas a tu casa.`,
      preparingStep: "preparamos y embalamos tus tarjetas.",
      preparedStep: "Tarjetas preparadas y embaladas con cuidado. ✓",
      shippedHeading: (name: string | null) => (name ? `¡Tus tarjetas ya están en camino, ${name}!` : "¡Tus tarjetas ya están en camino!"),
      delivery: EDITION.deliveryTime,
      hero: { src: `${SITE}/retrato/email-hero.jpg`, alt: `${BRAND_NAME}: tarjetas aromáticas con retratos de época de tu perro o tu gato` },
      guarantee:
        "Si una tarjeta llega dañada, mándanos una foto respondiendo a este email y te la reponemos sin coste. Además tienes 14 días desde la entrega para devolverlo.",
    };
  }
  return {
    confirmedStep,
    payNote,
    preparing: "Estamos revisando tu cuadro y embalándolo con mucho cuidado para que llegue perfecto a tu casa.",
    preparingStep: "preparamos y embalamos tu cuadro.",
    preparedStep: "Cuadro preparado y embalado con cuidado. ✓",
    shippedHeading: (name: string | null) => (name ? `¡Tu cuadro ya está en camino, ${name}!` : "¡Tu cuadro ya está en camino!"),
    delivery: "24–72 h",
    hero: { src: `${SITE}/products/jesus-frame/email-hero.jpg`, alt: "La luz que da paz a tu hogar. La Luz de Cristo" },
    guarantee:
      "Si llega dañado, mándanos una foto respondiendo a este email y te enviamos otro sin coste. Además tienes 14 días desde la entrega para devolverlo.",
  };
}

const TEXT_FOOTER = ["", "Un abrazo,", "El equipo de Velle", "", "velle.es · info@velle.es"];

export function buildOrderProcessingEmail(order: OrderRow): Email {
  const c = copyFor(order);
  const name = firstName(order);
  const address = addressLines(order);
  const heading = name ? `${name}, ya estamos preparando tu pedido` : "Ya estamos preparando tu pedido";
  const subject = `Estamos preparando tu pedido ${order.order_number}`;
  const intro = `Queríamos contarte que ya estamos trabajando en tu pedido ${order.order_number}. ${c.preparing}`;
  const lastStep = `Sale de nuestro almacén y lo recibes en casa, normalmente en ${c.delivery}.`;

  const html = emailLayout(
    subject,
    `
  <tr><td style="padding:16px 32px 0;">
    <h1 style="${H1}">${esc(heading)}</h1>
    <p style="margin:14px 0 0;font-size:16px;line-height:1.6;color:#201d1a;">${esc(intro).replace(
      esc(order.order_number),
      `<strong>${esc(order.order_number)}</strong>`
    )}</p>
  </td></tr>
  <tr><td style="padding:28px 32px 0;">
    <h2 style="${H2}">Cómo va tu pedido</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:15px;line-height:1.55;color:#201d1a;">${step(
      1,
      esc(c.confirmedStep)
    )}${step(2, `<strong>Ahora:</strong> ${esc(c.preparingStep)}`)}${step(3, esc(lastStep))}
    </table>${c.payNote ? `\n    <p style="margin:14px 0 0;${P.replace("margin:0;", "")}">${esc(c.payNote)}</p>` : ""}
  </td></tr>${
    address.length
      ? `
  <tr><td style="padding:24px 32px 0;">
    <p style="${LABEL}">Lo enviamos a</p>
    <p style="${P}">${address.map(esc).join("<br>")}</p>
    <p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#7a746b;">¿Hay que cambiar algo de la dirección? Responde a este email cuanto antes y lo corregimos.</p>
  </td></tr>`
      : ""
  }
  <tr><td style="padding:24px 32px 32px;">
    <p style="${P}">¿Tienes alguna pregunta? Responde a este email y te ayudamos encantados.</p>
    ${signOff()}
  </td></tr>`
  );

  const text = [
    heading,
    "",
    intro,
    "",
    "Cómo va tu pedido:",
    `1. ${c.confirmedStep}`,
    `2. Ahora: ${c.preparingStep}`,
    `3. ${lastStep}`,
    ...(c.payNote ? ["", c.payNote] : []),
    ...(address.length
      ? ["", "Lo enviamos a:", ...address, "", "¿Hay que cambiar algo de la dirección? Responde a este email cuanto antes y lo corregimos."]
      : []),
    "",
    "¿Tienes alguna pregunta? Responde a este email y te ayudamos encantados.",
    ...TEXT_FOOTER,
  ].join("\n");

  return { subject, html, text };
}

export function buildOrderShippedEmail(order: OrderRow): Email {
  const c = copyFor(order);
  const name = firstName(order);
  const address = addressLines(order);
  const heading = c.shippedHeading(name);
  const subject = `Tu pedido ${order.order_number} ya está en camino`;
  const intro = `Tu pedido ${order.order_number} ha salido de nuestro almacén y ya va de camino a tu casa. Normalmente llega en ${c.delivery}.`;
  const lastStep = `en camino a tu casa. Llega normalmente en ${c.delivery}.`;

  const html = emailLayout(
    subject,
    `
  <tr><td style="padding:16px 32px 0;">
    <h1 style="${H1}">${esc(heading)}</h1>
    <p style="margin:14px 0 0;font-size:16px;line-height:1.6;color:#201d1a;">${esc(intro).replace(
      esc(order.order_number),
      `<strong>${esc(order.order_number)}</strong>`
    )}</p>${c.payNote ? `\n    <p style="margin:12px 0 0;font-size:16px;line-height:1.6;color:#201d1a;">${esc(c.payNote)}</p>` : ""}
  </td></tr>
  <tr><td style="padding:24px 32px 0;">
    <img src="${c.hero.src}" alt="${esc(c.hero.alt)}" width="496" style="display:block;width:100%;max-width:496px;height:auto;border:0;border-radius:8px;">
  </td></tr>
  <tr><td style="padding:28px 32px 0;">
    <h2 style="${H2}">Cómo va tu pedido</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:15px;line-height:1.55;color:#201d1a;">${step(
      1,
      esc(c.confirmedStep)
    )}${step(2, esc(c.preparedStep))}${step(3, `<strong>Ahora:</strong> ${esc(lastStep)}`)}
    </table>
  </td></tr>${
    address.length
      ? `
  <tr><td style="padding:24px 32px 0;">
    <p style="${LABEL}">Lo enviamos a</p>
    <p style="${P}">${address.map(esc).join("<br>")}</p>
  </td></tr>`
      : ""
  }
  <tr><td style="padding:24px 32px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7f2;border:1px solid #e4ddd2;border-radius:8px;">
      <tr><td style="padding:18px 20px;">
        <p style="${LABEL}">Cuando lo recibas</p>
        <p style="${P}">${esc(c.guarantee)} <a href="${SITE}/devoluciones" style="color:#c98b4f;">Ver garantía y devoluciones</a>.</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:24px 32px 32px;">
    <p style="${P}">¿Tienes alguna pregunta sobre el envío? Responde a este email y te ayudamos encantados.</p>
    ${signOff()}
  </td></tr>`
  );

  const text = [
    heading,
    "",
    intro,
    ...(c.payNote ? [c.payNote] : []),
    "",
    "Cómo va tu pedido:",
    `1. ${c.confirmedStep}`,
    `2. ${c.preparedStep}`,
    `3. Ahora: ${lastStep}`,
    ...(address.length ? ["", "Lo enviamos a:", ...address] : []),
    "",
    `Cuando lo recibas: ${c.guarantee.charAt(0).toLowerCase()}${c.guarantee.slice(1)} ${SITE}/devoluciones`,
    "",
    "¿Tienes alguna pregunta sobre el envío? Responde a este email y te ayudamos encantados.",
    ...TEXT_FOOTER,
  ].join("\n");

  return { subject, html, text };
}
