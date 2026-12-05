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
    <section id="top" className="bg-white">
      {/* top notice bar */}
      <div
        className="bg-green py-2 text-center text-[13px] font-medium text-white"
        style={{ background: '#1a7a3c' }}
      >
        ক্যাশ অন ডেলিভারি · ঢাকায় ৳
        {toBanglaDigits(site.delivery.inside.charge)} · ঢাকার বাইরে ৳
        {toBanglaDigits(site.delivery.outside.charge)}
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* ছবি — mobile এ আগে দেখাবে */}
          <div className="relative order-first lg:order-last">
            <div
              className="relative overflow-hidden rounded-xl"
              style={{ aspectRatio: '1/1' }}
            >
              <Image
                src="/images/patali.jpg"
                alt="খেজুর পাটালি গুড়"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* discount tag */}
            <div className="absolute top-3 right-3 rounded-lg bg-brand px-3 py-2 text-center text-white shadow-lg">
              <p className="text-[11px] font-medium">পর্যন্ত</p>
              <p className="text-[22px] font-bold leading-none">১৫%</p>
              <p className="text-[11px] font-medium">ছাড়</p>
            </div>
          </div>

          {/* text */}
          <div>
            <p className="text-[13px] font-medium text-muted">
              শীত মৌসুম ২০২৬ · রসবাড়ি
            </p>

            <h1
              className="mt-3 font-display text-ink"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.4rem)',
                lineHeight: '1.2',
              }}
            >
              গাছ থেকে সরাসরি —<br />
              <span style={{ color: '#c0392b' }}>খাঁটি খেজুর গুড়</span>
            </h1>

            <p className="mt-4 text-[16px] leading-[1.8] text-muted">
              চিনি নেই, হাইড্রোজ নেই, কেমিক্যাল নেই। ভোরে গাছ থেকে নামানো রস
              সেদিনই জ্বাল দিয়ে তৈরি। সারা বাংলাদেশে ডেলিভারি।
            </p>

            {/* key points */}
            <ul className="mt-5 space-y-2">
              {[
                '১০০% খাঁটি, কোনো ভেজাল নেই',
                'গাছি থেকে সরাসরি, মাঝে পাইকার নেই',
                'পছন্দ না হলে ফেরত দিতে পারবেন',
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-[14px] text-ink"
                >
                  <span className="mt-1 text-[#1a7a3c]">✓</span> {t}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="rounded-lg py-3.5 text-center text-[16px] font-bold text-white transition-colors"
                style={{
                  background: '#c0392b',
                  paddingLeft: '2rem',
                  paddingRight: '2rem',
                }}
              >
                গুড় দেখুন ও অর্ডার করুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.question)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg py-3.5 text-[16px] font-bold text-white"
                style={{
                  background: '#25d366',
                  paddingLeft: '1.5rem',
                  paddingRight: '1.5rem',
                }}
              >
                <FaWhatsapp className="h-5 w-5" /> WhatsApp এ জিজ্ঞেস করুন
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
