'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMenu, LuShoppingBag, LuX } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-sm transition-shadow',
        scrolled ? 'border-line shadow-sm' : 'border-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#top" aria-label={site.name}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[14px] text-muted hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#order"
            aria-label="অর্ডার"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand transition-colors"
          >
            <LuShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                {toBanglaDigits(itemCount)}
              </span>
            )}
          </a>
          <a
            href="#order"
            className="hidden rounded-full bg-brand px-5 py-2 text-[14px] font-semibold text-white hover:bg-brand-dark transition-colors sm:block"
          >
            অর্ডার করুন
          </a>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand transition-colors lg:hidden"
          >
            {menuOpen ? (
              <LuX className="h-5 w-5" />
            ) : (
              <LuMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <ul className="px-5 py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-line py-3.5 text-[16px] text-ink last:border-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 px-5 pb-5">
              <a
                href="#order"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-brand py-3 text-center text-[15px] font-semibold text-white"
              >
                অর্ডার করুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-[15px] font-semibold text-ink"
              >
                <FaWhatsapp className="h-5 w-5 text-whatsapp" /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
