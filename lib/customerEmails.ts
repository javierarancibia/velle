import type { CustomerEmailKind, OrderRow } from "./types";

// Shared by the server (lib/notify.ts) and the admin buttons, so no server
// imports here.

export const CUSTOMER_EMAILS: { kind: CustomerEmailKind; label: string; column: keyof OrderRow }[] = [
  { kind: "confirmation", label: "Confirmación de compra", column: "confirmation_email_sent_at" },
  { kind: "processing", label: "Pedido en preparación", column: "processing_email_sent_at" },
  { kind: "shipped", label: "Pedido enviado", column: "shipped_email_sent_at" },
];

export function isCustomerEmailKind(value: unknown): value is CustomerEmailKind {
  return CUSTOMER_EMAILS.some((e) => e.kind === value);
}

// Why an order can't get a customer email, or null if it can. The cuadro has
// all three; the tarjetas aromáticas (16 Dec 2026) only the pay-on-delivery
// confirmation, since "en preparación" and "enviado" still talk about a cuadro.
export function customerEmailBlocker(order: OrderRow, kind: CustomerEmailKind = "confirmation"): string | null {
  const kindOk =
    order.personalization.kind === "cuadro-jesus" ||
    (order.personalization.kind === "tarjetas-aromaticas" && order.payment_method === "cod" && kind === "confirmation");
  if (!kindOk) return "Este email solo existe para el cuadro";
  // Cash-on-delivery orders get emails before they are paid (they pay the
  // courier), unless canceled.
  if (order.payment_method === "cod") {
    if (order.status === "canceled") return "El pedido está cancelado";
  } else if (!order.paid_at) return "El pedido no está pagado";
  if (!order.customer_email) return "El pedido no tiene email";
  return null;
}
