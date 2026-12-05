// Order logic that has nothing to do with the UI: totals, phone check and the WhatsApp message.
// There is no backend. A confirmed order is sent to the shop as a pre-filled WhatsApp message.

import { findProduct, formatTaka, site, toBanglaDigits, type DeliveryArea } from "./data";

/** One row in the cart: which product, which size (index into product.sizes) and how many. */
export type CartItem = {
  productId: string;
  sizeIndex: number;
  quantity: number;
};

export type Customer = {
  name: string;
  phone: string;
  address: string;
  note: string;
};

/** Looks up the product and size for a cart row and works out its price. */
export function describeItem(item: CartItem) {
  const product = findProduct(item.productId);
  const size = product.sizes[item.sizeIndex];
  return { product, size, total: size.price * item.quantity };
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + describeItem(item).total, 0);
}

/** Customers often type the number in Bangla digits, so convert before checking. */
function toEnglishDigits(text: string) {
  return text.replace(/[০-৯]/g, (digit) => String("০১২৩৪৫৬৭৮৯".indexOf(digit)));
}

/** Accepts 01XXXXXXXXX, with or without +88 / 88 in front, spaces and dashes allowed. */
export function isValidBdPhone(phone: string) {
  const digits = toEnglishDigits(phone).replace(/[\s-]/g, "");
  return /^(?:\+?88)?01[3-9]\d{8}$/.test(digits);
}

/** Returns an error message for each field that is wrong. An empty object means the form is fine. */
export function validateCustomer(customer: Customer) {
  const errors: Partial<Record<keyof Customer, string>> = {};
  if (customer.name.trim().length < 2) errors.name = "আপনার নাম লিখুন";
  if (!isValidBdPhone(customer.phone)) errors.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন";
  if (customer.address.trim().length < 8) errors.address = "পূর্ণ ঠিকানা লিখুন";
  return errors;
}

type OrderSummary = {
  items: CartItem[];
  area: DeliveryArea;
  customer: Customer;
  subtotal: number;
  deliveryCharge: number;
  total: number;
};

/** The text that lands in the shop's WhatsApp. *stars* make the line bold in WhatsApp. */
export function buildWhatsAppMessage(order: OrderSummary) {
  const { customer } = order;

  const itemLines = order.items.map((item, i) => {
    const { product, size, total } = describeItem(item);
    return `${toBanglaDigits(i + 1)}. ${product.name} — ${size.weight} × ${toBanglaDigits(item.quantity)} = ${formatTaka(total)}`;
  });

  const lines = [
    `*নতুন অর্ডার — ${site.name}*`,
    "",
    ...itemLines,
    "",
    `সাবটোটাল: ${formatTaka(order.subtotal)}`,
    `ডেলিভারি (${site.delivery[order.area].label}): ${formatTaka(order.deliveryCharge)}`,
    `*সর্বমোট: ${formatTaka(order.total)}*`,
    "",
    `নাম: ${customer.name}`,
    `ফোন: ${customer.phone}`,
    `ঠিকানা: ${customer.address}`,
  ];
  if (customer.note) lines.push(`নোট: ${customer.note}`);
  lines.push("", "পেমেন্ট: ক্যাশ অন ডেলিভারি");

  return lines.join("\n");
}

/** Escapes text typed by the customer before it goes into SweetAlert's html. */
export function escapeHtml(text: string) {
  const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, (char) => entities[char]);
}

/** HTML for the "please confirm" popup. Styles are in globals.css under .order-summary. */
export function buildConfirmHtml(order: OrderSummary) {
  const { customer } = order;

  const itemRows = order.items
    .map((item) => {
      const { product, size, total } = describeItem(item);
      return `<tr>
        <td>${product.name} <span class="muted">(${size.weight} × ${toBanglaDigits(item.quantity)})</span></td>
        <td>${formatTaka(total)}</td>
      </tr>`;
    })
    .join("");

  return `
    <table class="order-summary">
      ${itemRows}
      <tr>
        <td class="muted">ডেলিভারি (${site.delivery[order.area].short})</td>
        <td>${formatTaka(order.deliveryCharge)}</td>
      </tr>
      <tr class="total">
        <td>সর্বমোট</td>
        <td>${formatTaka(order.total)}</td>
      </tr>
    </table>
    <div class="order-customer">
      <b>${escapeHtml(customer.name)}</b> • ${escapeHtml(customer.phone)}<br/>${escapeHtml(customer.address)}
    </div>
    <p class="order-hint">কনফার্ম করলে হোয়াটসঅ্যাপে অর্ডারটি পাঠানো হবে।</p>`;
}
