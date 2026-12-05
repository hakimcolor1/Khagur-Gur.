"use client";

// List of what's in the cart, with + / − buttons. Pressing − on the last one removes the row.

import Image from "next/image";
import { LuMinus, LuPlus, LuTrash2 } from "react-icons/lu";
import { formatTaka, toBanglaDigits } from "@/lib/data";
import { describeItem } from "@/lib/order";
import { useCart } from "../CartProvider";

export function CartList() {
  const { items, changeQuantity, clearCart } = useCart();

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[17px] font-semibold text-ink">নির্বাচিত পণ্য</h3>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="flex items-center gap-1 text-sm text-muted hover:text-red-600"
          >
            <LuTrash2 className="h-4 w-4" /> সব মুছুন
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-line py-7 text-center text-[15px] text-muted">
          এখনো কোনো পণ্য যোগ করা হয়নি
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {items.map((item) => {
            const { product, size, total } = describeItem(item);
            const setQuantity = (quantity: number) => changeQuantity(item.productId, item.sizeIndex, quantity);

            return (
              <li key={`${item.productId}-${item.sizeIndex}`} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                  <Image src={product.image} alt="" fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium text-ink">{product.name}</p>
                  <p className="text-[13px] text-muted">
                    {size.weight} • {formatTaka(total)}
                  </p>
                </div>
                <div className="flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    aria-label="কমান"
                    onClick={() => setQuantity(item.quantity - 1)}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-sand"
                  >
                    <LuMinus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-[15px] font-semibold">{toBanglaDigits(item.quantity)}</span>
                  <button
                    type="button"
                    aria-label="বাড়ান"
                    onClick={() => setQuantity(item.quantity + 1)}
                    className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-sand"
                  >
                    <LuPlus className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
