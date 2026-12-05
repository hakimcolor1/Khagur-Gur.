"use client";

// Buttons that float over the page:
//  - a cart bar at the bottom (mobile only), shown once something is in the cart
//  - a "back to top" button after scrolling down a bit
//  - the round WhatsApp button

import { useEffect, useState } from "react";
import { LuArrowUp, LuShoppingBag } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { formatTaka, toBanglaDigits, whatsappGreeting, whatsappLink } from "@/lib/data";
import { useCart } from "./CartProvider";

export function FloatingActions() {
  const [showTopButton, setShowTopButton] = useState(false);
  const [orderSectionVisible, setOrderSectionVisible] = useState(false);
  const { itemCount, subtotal } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setShowTopButton(window.scrollY > 700);

      const orderSection = document.getElementById("order");
      if (orderSection) {
        const box = orderSection.getBoundingClientRect();
        setOrderSectionVisible(box.top < window.innerHeight && box.bottom > 0);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // no need for the cart bar while the order form itself is on screen
  const showCartBar = itemCount > 0 && !orderSectionVisible;

  return (
    <>
      <a
        href="#order"
        className={`fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-xl bg-ink px-5 py-3.5 text-[15px] font-semibold text-white shadow-xl transition-all duration-300 md:hidden ${
          showCartBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
        }`}
        aria-hidden={!showCartBar}
        tabIndex={showCartBar ? 0 : -1}
      >
        <span className="flex items-center gap-2">
          <LuShoppingBag className="h-5 w-5" /> {toBanglaDigits(itemCount)}টি পণ্য • {formatTaka(subtotal)}
        </span>
        <span>অর্ডার করুন →</span>
      </a>

      {/* move up when the cart bar is showing so they don't overlap */}
      <div
        className={`fixed right-4 z-40 flex flex-col items-center gap-3 transition-all duration-300 sm:right-6 ${
          showCartBar ? "bottom-21 md:bottom-6" : "bottom-5 sm:bottom-6"
        }`}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="উপরে যান"
          className={`grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-md transition-all hover:bg-sand ${
            showTopButton ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <LuArrowUp className="h-5 w-5" />
        </button>
        <a
          href={whatsappLink(whatsappGreeting.question)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="হোয়াটসঅ্যাপে কথা বলুন"
          className="grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105"
        >
          <FaWhatsapp className="h-7 w-7" />
        </a>
      </div>
    </>
  );
}
