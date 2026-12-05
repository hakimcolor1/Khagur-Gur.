import Image from 'next/image';
import { benefits, purityTips, toBanglaDigits } from '@/lib/data';
import { Reveal } from './ui';

export function Guide() {
  return (
    <>
      <section id="guide" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-5">
          <div className="mb-8 border-b pb-4 border-line">
            <h2 className="font-display text-[1.5rem] text-ink sm:text-[1.9rem]">
              খাঁটি গুড় চেনার উপায়
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              কেনার আগে এই ৫টি বিষয় মিলিয়ে নিন
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div
                className="relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src="/images/nolen.png"
                  alt="নলেন পাটালি গুড়"
                  fill
                  sizes="(max-width:1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ol className="space-y-4">
                {purityTips.map((tip, i) => (
                  <li
                    key={tip.title}
                    className="flex gap-3 border-b border-line pb-4 last:border-0"
                  >
                    <span
                      className="font-bold text-[1.2rem] leading-none shrink-0 w-7"
                      style={{ color: '#c0392b' }}
                    >
                      {toBanglaDigits(i + 1)}
                    </span>
                    <div>
                      <p className="font-semibold text-[14px] text-ink">
                        {tip.title}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                        {tip.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14" style={{ background: '#fff8f0' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-5">
          <div className="mb-6 border-b pb-4 border-line">
            <h2 className="font-display text-[1.4rem] text-ink sm:text-[1.7rem]">
              খেজুর গুড়ের পুষ্টিগুণ
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.04}>
                <div className="rounded-lg border border-line bg-white p-4">
                  <p className="font-semibold text-[14px] text-ink">
                    {b.title}
                  </p>
                  <p className="mt-1 text-[13px] text-muted">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[12px] text-muted">
            * ডায়াবেটিস থাকলে খাওয়ার আগে ডাক্তারের পরামর্শ নিন।
          </p>
        </div>
      </section>
    </>
  );
}
