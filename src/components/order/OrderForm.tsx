"use client";

// The order section. Left column: pick products (ProductPicker) and see the cart (CartList).
// Right column: customer details, delivery area, totals and the confirm button.
//
// What happens on "confirm":
//   1. check the cart isn't empty and the name / phone / address look right
//   2. show a summary popup and ask the customer to confirm
//   3. open WhatsApp with the whole order typed out, ready to send to the shop
//   4. clear the form and show a thank-you popup

import { useState } from "react";
import type { IconType } from "react-icons";
import { LuMapPin, LuPhone, LuShieldCheck, LuUser } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { formatTaka, site, whatsappLink, type DeliveryArea } from "@/lib/data";
import {
  buildConfirmHtml,
  buildWhatsAppMessage,
  escapeHtml,
  validateCustomer,
  type Customer,
} from "@/lib/order";
import { dialog, toast } from "@/lib/alerts";
import { useCart } from "../CartProvider";
import { Container, Reveal, SectionTitle } from "../ui";
import { CartList } from "./CartList";
import { ProductPicker } from "./ProductPicker";

const emptyCustomer: Customer = { name: "", phone: "", address: "", note: "" };

type FieldErrors = Partial<Record<keyof Customer, string>>;

export function OrderForm() {
  const { items, subtotal, clearCart } = useCart();
  const [area, setArea] = useState<DeliveryArea>("inside");
  const [customer, setCustomer] = useState(emptyCustomer);
  const [errors, setErrors] = useState<FieldErrors>({});

  // no delivery charge until something is in the cart
  const deliveryCharge = items.length > 0 ? site.delivery[area].charge : 0;
  const total = subtotal + deliveryCharge;

  // returns the onChange handler for one field; also clears that field's error while typing
  const updateField = (key: keyof Customer) => (value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (items.length === 0) {
      dialog.fire({
        icon: "info",
        title: "কোনো পণ্য যোগ করা হয়নি",
        text: "অর্ডার করতে অন্তত একটি পণ্য যোগ করুন।",
        confirmButtonText: "ঠিক আছে",
      });
      return;
    }

    const fieldErrors = validateCustomer(customer);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      toast.fire({ icon: "error", title: "অনুগ্রহ করে লাল চিহ্নিত তথ্যগুলো ঠিক করুন" });
      return;
    }

    const order = { items, area, customer, subtotal, deliveryCharge, total };

    const answer = await dialog.fire({
      title: "অর্ডার নিশ্চিত করুন",
      html: buildConfirmHtml(order),
      showCancelButton: true,
      confirmButtonText: "কনফার্ম করুন",
      cancelButtonText: "পরিবর্তন করবো",
      focusConfirm: true,
    });
    if (!answer.isConfirmed) return;

    openInNewTab(whatsappLink(buildWhatsAppMessage(order)));

    clearCart();
    setCustomer(emptyCustomer);

    await dialog.fire({
      icon: "success",
      title: `ধন্যবাদ, ${escapeHtml(customer.name)}!`,
      html: "হোয়াটসঅ্যাপে আপনার অর্ডারের মেসেজ তৈরি হয়েছে। <b>মেসেজটি Send করুন</b>।<br/>আমরা শীঘ্রই কল করে অর্ডার নিশ্চিত করবো।",
      confirmButtonText: "ঠিক আছে",
    });
  }

  return (
    <section id="order" className="border-t border-line bg-sand py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          number="০৮"
          label="অর্ডার"
          title="অর্ডার করুন, টাকা দিন হাতে পেয়ে"
          subtitle="পণ্য আর ঠিকানা দিন। অর্ডারটি হোয়াটসঅ্যাপে আমাদের কাছে আসবে, আমরা কল করে নিশ্চিত করব।"
        />

        {/* noValidate: we show our own Bangla error messages instead of the browser's */}
        <form onSubmit={handleSubmit} noValidate className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          <Reveal className="space-y-5">
            <ProductPicker />
            <CartList />
          </Reveal>

          {/* on desktop this column stays on screen while the left one scrolls */}
          <Reveal delay={0.08} className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="text-[17px] font-semibold text-ink">২. ডেলিভারি তথ্য</h3>

              <div className="mt-4 space-y-3.5">
                <TextField
                  id="o-name"
                  label="আপনার নাম"
                  placeholder="আপনার নাম *"
                  icon={LuUser}
                  autoComplete="name"
                  value={customer.name}
                  error={errors.name}
                  onChange={updateField("name")}
                />
                <TextField
                  id="o-phone"
                  label="মোবাইল নম্বর"
                  placeholder="মোবাইল নম্বর (০১XXXXXXXXX) *"
                  icon={LuPhone}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={customer.phone}
                  error={errors.phone}
                  onChange={updateField("phone")}
                />
                <TextField
                  id="o-addr"
                  label="পূর্ণ ঠিকানা"
                  placeholder="পূর্ণ ঠিকানা (বাসা, রোড, থানা, জেলা) *"
                  icon={LuMapPin}
                  multiline
                  autoComplete="street-address"
                  value={customer.address}
                  error={errors.address}
                  onChange={updateField("address")}
                />
                <TextField
                  id="o-note"
                  label="অতিরিক্ত নোট"
                  placeholder="অতিরিক্ত নোট (ঐচ্ছিক)"
                  value={customer.note}
                  onChange={updateField("note")}
                />

                <DeliveryAreaPicker value={area} onChange={setArea} />
              </div>

              <dl className="mt-6 space-y-2 border-t border-line pt-5 text-[15px] text-muted">
                <div className="flex justify-between">
                  <dt>সাবটোটাল</dt>
                  <dd className="text-ink">{formatTaka(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>ডেলিভারি চার্জ</dt>
                  <dd className="text-ink">{formatTaka(deliveryCharge)}</dd>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <dt className="text-[17px] font-semibold text-ink">সর্বমোট</dt>
                  <dd className="font-display text-2xl text-brand">{formatTaka(total)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 text-[17px] font-semibold text-white transition-colors hover:bg-brand-dark active:scale-[.99]"
              >
                <FaWhatsapp className="h-5 w-5" /> অর্ডার কনফার্ম করুন
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[13px] text-muted">
                <LuShieldCheck className="h-4 w-4 text-leaf" /> পণ্য হাতে পেয়ে টাকা পরিশোধ করুন
              </p>
            </div>
          </Reveal>
        </form>
      </Container>
    </section>
  );
}

/**
 * Opens WhatsApp in a new tab.
 * We don't pass "noopener" to window.open because then it always returns null, and we
 * couldn't tell whether the popup was blocked. Setting opener = null does the same job.
 */
function openInNewTab(url: string) {
  const newTab = window.open(url, "_blank");
  if (newTab) newTab.opener = null;
  else window.location.href = url; // popup was blocked, so open WhatsApp in this tab
}

/** Text input (or textarea) with an icon on the left and an error message underneath. */
function TextField({
  id,
  label,
  placeholder,
  icon: Icon,
  multiline = false,
  error,
  value,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
}: {
  id: string;
  label: string; // for screen readers; sighted users read the placeholder
  placeholder: string;
  icon?: IconType;
  multiline?: boolean;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
}) {
  const className = [
    "w-full rounded-xl border bg-white py-3 pr-4 text-base text-ink outline-none transition",
    "placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10",
    Icon ? "pl-11" : "pl-4",
    error ? "border-red-400" : "border-line",
    multiline ? "resize-none" : "",
  ].join(" ");

  const shared = {
    id,
    placeholder,
    autoComplete,
    value,
    className,
    "aria-invalid": Boolean(error),
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value),
  };

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={`pointer-events-none absolute left-4 h-5 w-5 text-muted/70 ${
              multiline ? "top-3.5" : "top-1/2 -translate-y-1/2" // stay on the first line of a textarea
            }`}
          />
        )}
        {multiline ? <textarea rows={3} {...shared} /> : <input type={type} inputMode={inputMode} {...shared} />}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

/** Two cards: inside Dhaka / outside Dhaka. They are real radio buttons, hidden behind the card. */
function DeliveryAreaPicker({ value, onChange }: { value: DeliveryArea; onChange: (area: DeliveryArea) => void }) {
  const areas = Object.keys(site.delivery) as DeliveryArea[];

  return (
    <fieldset>
      <legend className="mb-2 text-sm text-muted">ডেলিভারি এলাকা</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {areas.map((area) => {
          const { short, charge, time } = site.delivery[area];
          const selected = area === value;
          return (
            <label
              key={area}
              className={`cursor-pointer rounded-xl border-2 p-3 transition-colors ${
                selected ? "border-brand bg-brand-soft/50" : "border-line hover:border-ink/30"
              }`}
            >
              <input
                type="radio"
                name="area"
                value={area}
                checked={selected}
                onChange={() => onChange(area)}
                className="sr-only"
              />
              <span className="block text-sm font-medium text-ink">{short}</span>
              <span className="block text-[13px] text-muted">
                {formatTaka(charge)} • {time}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
