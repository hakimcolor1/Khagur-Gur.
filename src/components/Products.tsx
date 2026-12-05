'use client';
import Image from 'next/image';
import { useState } from 'react';
import { formatTaka, products, type Product } from '@/lib/data';
import { useCart } from './CartProvider';

export function Products() {
  return (
    <section
      id="products"
      className="py-10 sm:py-14"
      style={{ background: '#fef9ee' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="mb-7 flex items-end justify-between border-b-2 pb-3"
          style={{ borderColor: '#b5451b' }}
        >
          <div>
            <h2 className="font-display text-[1.6rem] text-ink sm:text-[2rem]">
              আমাদের পণ্য
            </h2>
            <p className="mt-0.5 text-[13px]" style={{ color: '#6b5a46' }}>
              সব গুড় এই মৌসুমের · ক্যাশ অন ডেলিভারি
            </p>
          </div>
          <a
            href="#order"
            className="hidden rounded-lg px-4 py-2 text-[13px] font-bold text-white sm:block"
            style={{ background: '#b5451b' }}
          >
            অর্ডার ফর্ম →
          </a>
        </div>

        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [sizeIndex, setSizeIndex] = useState(1);
  const { addItem } = useCart();
  const size = product.sizes[sizeIndex];

  return (
    <article
      className="overflow-hidden rounded-xl border bg-paper shadow-sm"
      style={{ borderColor: '#e6ddd0' }}
    >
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
            className="absolute top-2 left-2 rounded px-2 py-0.5 text-[11px] font-bold text-white"
            style={{ background: '#b5451b' }}
          >
            {product.badge}
          </span>
        )}
        {index === 0 && (
          <span
            className="absolute top-2 right-2 rounded px-2 py-0.5 text-[11px] font-bold text-white"
            style={{ background: '#2d6a4f' }}
          >
            🔥 HOT
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-[14px] leading-tight text-ink">
          {product.name}
        </h3>
        <p
          className="mt-1 text-[11px] leading-snug"
          style={{ color: '#6b5a46' }}
        >
          {product.description}
        </p>

        {/* sizes */}
        <div className="mt-2.5 flex gap-1">
          {product.sizes.map((opt, i) => (
            <button
              key={opt.weight}
              onClick={() => setSizeIndex(i)}
              className="flex-1 rounded border py-1 text-[11px] font-medium transition-colors"
              style={
                i === sizeIndex
                  ? {
                      background: '#1c1208',
                      color: '#fff',
                      borderColor: '#1c1208',
                    }
                  : {
                      background: '#fff',
                      color: '#6b5a46',
                      borderColor: '#e6ddd0',
                    }
              }
            >
              {opt.weight}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          <span
            className="font-bold text-[1.2rem] leading-none"
            style={{ color: '#b5451b' }}
          >
            {formatTaka(size.price)}
          </span>
          {size.oldPrice && (
            <span
              className="text-[11px] line-through"
              style={{ color: '#6b5a46' }}
            >
              {formatTaka(size.oldPrice)}
            </span>
          )}
        </div>

        <button
          onClick={() => addItem(product.id, sizeIndex)}
          className="mt-2.5 w-full rounded-lg py-2.5 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
          style={{ background: '#2d6a4f' }}
        >
          + অর্ডারে যোগ করুন
        </button>
      </div>
    </article>
  );
}
