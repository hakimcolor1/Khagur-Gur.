'use client';
import Image from 'next/image';
import { useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import { formatTaka, products, type Product } from '@/lib/data';
import { useCart } from './CartProvider';
import { Container, Reveal } from './ui';

export function Products() {
  return (
    <section id="products" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="mb-10 border-t border-line pt-6">
            <h2
              className="font-display text-ink"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
            >
              আমাদের গুড়
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              সাইজ বেছে নিন, দাম ঢাকা ও ঢাকার বাইরে একই।
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 2) * 0.07}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [sizeIndex, setSizeIndex] = useState(1);
  const { addItem } = useCart();
  const size = product.sizes[sizeIndex];

  return (
    <article className="group">
      {/* photo */}
      <div
        className="relative overflow-hidden rounded-xl bg-sand"
        style={{ aspectRatio: '4/3' }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:640px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-md bg-paper px-2.5 py-1 text-[12px] font-medium text-brand">
            {product.badge}
          </span>
        )}
      </div>

      {/* info */}
      <div className="mt-4">
        <p className="text-[11px] tracking-widest text-muted uppercase">
          {product.nameEn}
        </p>
        <h3 className="mt-1 font-display text-[1.5rem] leading-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[14px] leading-[1.75] text-muted">
          {product.description}
        </p>

        {/* size picker */}
        <div className="mt-4 flex gap-2">
          {product.sizes.map((opt, i) => (
            <button
              key={opt.weight}
              onClick={() => setSizeIndex(i)}
              className={[
                'flex-1 rounded-lg border py-2 text-[13px] transition-colors',
                i === sizeIndex
                  ? 'border-ink bg-ink text-white'
                  : 'border-line text-muted hover:border-ink/40',
              ].join(' ')}
            >
              {opt.weight}
            </button>
          ))}
        </div>

        {/* price + add */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[1.9rem] leading-none text-ink">
              {formatTaka(size.price)}
            </span>
            {size.oldPrice && (
              <span className="text-[13px] text-muted line-through">
                {formatTaka(size.oldPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => addItem(product.id, sizeIndex)}
            className="flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            <LuPlus className="h-4 w-4" /> যোগ করুন
          </button>
        </div>
      </div>
    </article>
  );
}
