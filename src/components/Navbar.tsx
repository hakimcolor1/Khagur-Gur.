'use client';
import { useEffect, useState } from 'react';
import { LuMenu, LuShoppingBag, LuX } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { AnimatePresence, motion } from 'framer-motion';
import {
  navLinks,
  site,
  toBanglaDigits,
  whatsappGreeting,
  whatsappLink,
} from '@/lib/data';
import { useCart } from './CartProvider';
import { Logo } from './ui';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-50 bg-white transition-shadow',
        scrolled ? 'shadow-md' : 'border-b border-line',
      ].join(' ')}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-5">
        <a href="#top">
          <Logo />
        </a>

        {/* desktop links */}
        <ul className="hidden gap-5 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[14px] text-muted hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* cart icon */}
          <a
            href="#order"
            className="relative grid h-9 w-9 place-items-center rounded-full hover:bg-sand text-ink"
          >
            <LuShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-0.5 text-[10px] font-bold text-white">
                {toBanglaDigits(itemCount)}
              </span>
            )}
          </a>

          {/* whatsapp — always visible */}
          <a
            href={whatsappLink(whatsappGreeting.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-whatsapp px-3 py-2 text-[13px] font-semibold text-white sm:flex"
          >
            <FaWhatsapp className="h-4 w-4" /> WhatsApp
          </a>

          {/* order button */}
          <a
            href="#order"
            className="rounded-md bg-brand px-4 py-2 text-[13px] font-semibold text-white hover:bg-brand-dark transition-colors"
          >
            অর্ডার করুন
          </a>

          {/* mobile menu toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-sand lg:hidden"
          >
            {open ? (
              <LuX className="h-5 w-5" />
            ) : (
              <LuMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <ul className="px-4 py-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-3 text-[15px] text-ink last:border-0"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 px-4 py-3">
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="rounded-md bg-brand py-3 text-center text-[14px] font-semibold text-white"
              >
                অর্ডার করুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-md bg-whatsapp py-3 text-[14px] font-semibold text-white"
              >
                <FaWhatsapp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
