'use client';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  site,
  toBanglaDigits,
  whatsappGreeting,
  whatsappLink,
} from '@/lib/data';

export function Hero() {
  return (
    <section id="top">
      {/* announcement bar */}
      <div
        className="py-2 text-center text-[13px] font-semibold text-white"
        style={{ background: '#2d6a4f' }}
      >
        🚚 ক্যাশ অন ডেলিভারি · ঢাকায় মাত্র ৳
        {toBanglaDigits(site.delivery.inside.charge)} · সারা বাংলাদেশে ৳
        {toBanglaDigits(site.delivery.outside.charge)}
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_480px] lg:items-center">
          {/* left — text */}
          <div>
            {/* season tag */}
            <span
              className="inline-block rounded-sm px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white"
              style={{ background: '#d4a017' }}
            >
              শীত মৌসুম ২০২৬
            </span>

            <h1
              className="mt-4 font-display text-ink"
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 4rem)',
                lineHeight: '1.15',
              }}
            >
              গাছ থেকে সরাসরি —<br />
              <span style={{ color: '#b5451b' }}>খাঁটি খেজুর গুড়</span>
            </h1>

            <p
              className="mt-5 max-w-lg text-[16px] leading-[1.85]"
              style={{ color: '#6b5a46' }}
            >
              ভোরে মাটির হাঁড়িতে জমা তাজা রস সেদিনই জ্বাল দিয়ে তৈরি করা হয়।
              কোনো চিনি নেই, কোনো হাইড্রোজ নেই, কোনো কেমিক্যাল নেই।
            </p>

            {/* checklist */}
            <ul className="mt-5 space-y-2.5">
              {[
                '১০০% খাঁটি, সম্পূর্ণ প্রাকৃতিক',
                'সরাসরি গাছি থেকে — মাঝে কোনো পাইকার নেই',
                'ক্যাশ অন ডেলিভারি — আগে টাকা নয়',
                'পছন্দ না হলে ডেলিভারির সময়ই ফেরত দিন',
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2.5 text-[15px]"
                  style={{ color: '#1c1208' }}
                >
                  <span
                    className="mt-0.5 shrink-0 text-[16px]"
                    style={{ color: '#2d6a4f' }}
                  >
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            {/* buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-lg px-7 py-3.5 text-[16px] font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                style={{ background: '#b5451b' }}
              >
                এখনই অর্ডার করুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.question)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-6 py-3.5 text-[16px] font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                style={{ background: '#25d366' }}
              >
                <FaWhatsapp className="h-5 w-5" /> WhatsApp এ কথা বলুন
              </a>
            </div>

            {/* phone number */}
            <p className="mt-5 text-[13px]" style={{ color: '#6b5a46' }}>
              সরাসরি ফোন করুন:{' '}
              <a
                href={`tel:${site.phoneTel}`}
                className="font-bold"
                style={{ color: '#1c1208' }}
              >
                {site.phoneDisplay}
              </a>
            </p>
          </div>

          {/* right — photos */}
          <div className="relative">
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{ aspectRatio: '4/4.5' }}
            >
              <Image
                src="/images/pot-tree.jpg"
                alt="খেজুর গাছে রসের হাঁড়ি"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width:1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            {/* overlapping product photo */}
            <div
              className="absolute -bottom-5 -left-4 overflow-hidden rounded-xl border-4 border-paper shadow-xl"
              style={{ width: '42%', aspectRatio: '1/1' }}
            >
              <Image
                src="/images/patali.jpg"
                alt="পাটালি গুড়"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>

            {/* tag */}
            <div
              className="absolute top-4 right-4 rounded-xl px-3 py-2 text-center text-white shadow-lg"
              style={{ background: '#b5451b' }}
            >
              <p className="text-[22px] font-bold leading-none">১৫%</p>
              <p className="text-[11px] font-semibold">ছাড়</p>
            </div>
          </div>
        </div>

        {/* trust bar */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-line pt-6 sm:grid-cols-4">
          {[
            { n: '৫০০+', t: 'সন্তুষ্ট ক্রেতা' },
            { n: '১০০%', t: 'খাঁটি গুড়' },
            { n: '২৪/৭', t: 'WhatsApp সাপোর্ট' },
            { n: 'COD', t: 'ক্যাশ অন ডেলিভারি' },
          ].map(({ n, t }) => (
            <div key={t} className="text-center">
              <p
                className="font-display text-[1.5rem] font-bold"
                style={{ color: '#b5451b' }}
              >
                {n}
              </p>
              <p className="text-[13px]" style={{ color: '#6b5a46' }}>
                {t}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
