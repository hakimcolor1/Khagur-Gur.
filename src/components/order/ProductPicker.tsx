"use client";

// Step 1 of the order form: pick a product, pick a size, add it to the cart.

import Image from "next/image";
import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { findProduct, formatTaka, products } from "@/lib/data";
import { useCart } from "../CartProvider";

export function ProductPicker() {
  const { addItem } = useCart();
  const [productId, setProductId] = useState(products[0].id);
  const [sizeIndex, setSizeIndex] = useState(1); // 1 kg by default

  const product = findProduct(productId);

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h3 className="text-[17px] font-semibold text-ink">১. পণ্য নির্বাচন করুন</h3>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {products.map((option) => {
          const selected = option.id === productId;
          return (
            <button
              type="button"
              key={option.id}
              onClick={() => setProductId(option.id)}
              aria-pressed={selected}
              className={`overflow-hidden rounded-xl border-2 text-left transition-colors ${
                selected ? "border-brand" : "border-line hover:border-ink/30"
              }`}
            >
              <div className="relative aspect-4/3 bg-sand">
                <Image src={option.image} alt={option.name} fill sizes="160px" className="object-cover" />
              </div>
              <p className="px-2.5 py-2 text-[13px] leading-tight font-medium text-ink">{option.name}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {product.sizes.map((size, i) => {
          const selected = i === sizeIndex;
          return (
            <button
              type="button"
              key={size.weight}
              onClick={() => setSizeIndex(i)}
              aria-pressed={selected}
              className={`rounded-xl border py-2.5 text-center transition-colors ${
                selected ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink/40"
              }`}
            >
              <span className="block text-[13px]">{size.weight}</span>
              <span className="block text-[15px] font-semibold">{formatTaka(size.price)}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => addItem(productId, sizeIndex)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-ink py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
      >
        <LuPlus className="h-5 w-5" /> অর্ডারে যোগ করুন
      </button>
    </div>
  );
}
