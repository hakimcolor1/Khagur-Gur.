import Image from 'next/image';
import { benefits, purityTips, toBanglaDigits } from '@/lib/data';
import { Reveal } from './ui';

export function Guide() {
  return (
    <>
      {/* purity tips */}
      <section id="guide" className="bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="mb-7 border-b-2 pb-3"
            style={{ borderColor: '#b5451b' }}
          >
            <h2 className="font-display text-[1.5rem] text-ink sm:text-[1.9rem]">
              খাঁটি গুড় চেনার উপায়
            </h2>
            <p className="mt-0.5 text-[13px]" style={{ color: '#6b5a46' }}>
              কেনার আগে এই ৫টি বিষয় দেখে নিন
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[380px_1fr] lg:items-start">
            <Reveal>
              <div
                className="relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src="/images/nolen.png"
                  alt="নলেন পাটালি গুড়"
                  fill
                  sizes="(max-width:1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-[12px]" style={{ color: '#6b5a46' }}>
                খাঁটি পাটালি ভাঙলে ভেতরটা নরম ও দানাদার হয়।
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <ol className="divide-y" style={{ borderColor: '#e6ddd0' }}>
                {purityTips.map((tip, i) => (
                  <li key={tip.title} className="flex gap-4 py-4">
                    <span
                      className="font-display text-[1.5rem] font-bold leading-none shrink-0 w-7"
                      style={{ color: '#b5451b' }}
                    >
                      {toBanglaDigits(i + 1)}
                    </span>
                    <div>
                      <p className="font-semibold text-[14px] text-ink">
                        {tip.title}
                      </p>
                      <p
                        className="mt-0.5 text-[13px] leading-relaxed"
                        style={{ color: '#6b5a46' }}
                      >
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

      {/* benefits */}
      <section className="py-10 sm:py-14" style={{ background: '#fef9ee' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="mb-6 border-b-2 pb-3"
            style={{ borderColor: '#2d6a4f' }}
          >
            <h2 className="font-display text-[1.4rem] text-ink sm:text-[1.7rem]">
              খেজুর গুড়ের পুষ্টিগুণ
            </h2>
            <p className="mt-0.5 text-[13px]" style={{ color: '#6b5a46' }}>
              চিনির চেয়ে ভালো — তবে পরিমিত খাওয়াই ভালো
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.04}>
                <div
                  className="rounded-lg border bg-paper p-4"
                  style={{ borderColor: '#e6ddd0' }}
                >
                  <p className="font-semibold text-[14px] text-ink">
                    {b.title}
                  </p>
                  <p
                    className="mt-1 text-[13px] leading-relaxed"
                    style={{ color: '#6b5a46' }}
                  >
                    {b.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[12px]" style={{ color: '#6b5a46' }}>
            * ডায়াবেটিস থাকলে ডাক্তারের পরামর্শ নিন।
          </p>
        </div>
      </section>
    </>
  );
}
