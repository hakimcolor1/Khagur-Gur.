'use client';
import Image from 'next/image';
import { useState } from 'react';
import { formatTaka, products, type Product } from '@/lib/data';
import { useCart } from './CartProvider';
import { Reveal } from './ui';

export function Products() {
  return (
    <section
      id="products"
      className="bg-sand py-10 sm:py-14"
      style={{ background: '#fff8f0' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div
          className="mb-8 border-b-2 pb-4"
          style={{ borderColor: '#c0392b' }}
        >
          <h2 className="font-display text-[1.6rem] text-ink sm:text-[2rem]">
            আমাদের পণ্য
          </h2>
          <p className="mt-1 text-[14px] text-muted">
            সাইজ বেছে নিন — ঢাকায় ও সারা বাংলাদেশে ডেলিভারি
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [sizeIndex, setSizeIndex] = useState(1);
  const { addItem } = useCart();
  const size = product.sizes[sizeIndex];

  return (
    <article className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      {/* ছবি */}
      <div className="relative" style={{ aspectRatio: '1/1' }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:640px) 50vw, 25vw"
          className="object-cover"
        />
        {product.badge && (
          <span
            className="absolute top-2 left-2 rounded-md px-2 py-0.5 text-[11px] font-bold text-white"
            style={{ background: '#c0392b' }}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* info */}
      <div className="p-3">
        <h3 className="font-semibold text-[15px] leading-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-1 text-[12px] leading-relaxed text-muted">
          {product.description}
        </p>

        {/* size */}
        <div className="mt-3 flex gap-1.5">
          {product.sizes.map((opt, i) => (
            <button
              key={opt.weight}
              onClick={() => setSizeIndex(i)}
              className="flex-1 rounded border py-1.5 text-[12px] font-medium transition-colors"
              style={
                i === sizeIndex
                  ? {
                      background: '#1a1a1a',
                      color: '#fff',
                      borderColor: '#1a1a1a',
                    }
                  : {
                      background: '#fff',
                      color: '#666',
                      borderColor: '#e8e8e8',
                    }
              }
            >
              {opt.weight}
            </button>
          ))}
        </div>

        {/* price */}
        <div className="mt-3 flex items-center gap-2">
          <span
            className="font-bold text-[1.3rem]"
            style={{ color: '#c0392b' }}
          >
            {formatTaka(size.price)}
          </span>
          {size.oldPrice && (
            <span className="text-[12px] text-muted line-through">
              {formatTaka(size.oldPrice)}
            </span>
          )}
        </div>

        {/* add button */}
        <button
          onClick={() => addItem(product.id, sizeIndex)}
          className="mt-3 w-full rounded-lg py-2.5 text-[14px] font-bold text-white transition-colors"
          style={{ background: '#1a7a3c' }}
        >
          অর্ডারে যোগ করুন
        </button>
      </div>
    </article>
  );
}
