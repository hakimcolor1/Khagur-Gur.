"use client";

// Keeps the cart in memory so the product cards, the header badge, the mobile cart bar
// and the order form all see the same items. Nothing is saved, so a page refresh empties it.

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { findProduct } from "@/lib/data";
import { cartSubtotal, type CartItem } from "@/lib/order";
import { toast } from "@/lib/alerts";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (productId: string, sizeIndex: number) => void;
  changeQuantity: (productId: string, sizeIndex: number, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const isSameRow = (item: CartItem, productId: string, sizeIndex: number) =>
  item.productId === productId && item.sizeIndex === sizeIndex;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((productId: string, sizeIndex: number) => {
    setItems((current) => {
      const existing = current.find((item) => isSameRow(item, productId, sizeIndex));
      if (!existing) return [...current, { productId, sizeIndex, quantity: 1 }];

      // same product and size already in the cart: just add one more
      return current.map((item) => (item === existing ? { ...item, quantity: item.quantity + 1 } : item));
    });

    const product = findProduct(productId);
    toast.fire({ icon: "success", title: `${product.name} (${product.sizes[sizeIndex].weight}) যোগ হয়েছে` });
  }, []);

  const changeQuantity = useCallback((productId: string, sizeIndex: number, quantity: number) => {
    setItems((current) => {
      // going below 1 removes the row
      if (quantity <= 0) return current.filter((item) => !isSameRow(item, productId, sizeIndex));
      return current.map((item) => (isSameRow(item, productId, sizeIndex) ? { ...item, quantity } : item));
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: cartSubtotal(items),
      addItem,
      changeQuantity,
      clearCart,
    }),
    [items, addItem, changeQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart() must be used inside <CartProvider>");
  return cart;
}
