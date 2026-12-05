'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  site,
  toBanglaDigits,
  whatsappGreeting,
  whatsappLink,
} from '@/lib/data';
import { Container } from './ui';

const f = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="top" className="bg-paper">
      <Container className="pt-12 pb-20 sm:pt-16 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* text */}
          <div className="lg:pt-6">
            <motion.p {...f(0)} className="text-sm text-muted">
              শীত মৌসুম ২০২৬
            </motion.p>

            <motion.h1
              {...f(0.08)}
              className="mt-5 font-display text-ink"
              style={{
                fontSize: 'clamp(2.6rem, 5.5vw, 4.6rem)',
                lineHeight: '1.1',
              }}
            >
              শীতের ভোরে
              <br />
              গাছ থেকে
              <br />
              <span className="text-brand">খাঁটি খেজুর গুড়</span>
            </motion.h1>

            <motion.p
              {...f(0.16)}
              className="mt-6 max-w-md text-[17px] leading-[1.9] text-muted"
            >
              ভোরে মাটির হাঁড়িতে জমা রস সেদিনই ধীর আঁচে জ্বাল দেওয়া হয়। চিনি,
              রং বা হাইড্রোজ নেই।
            </motion.p>

            <motion.div {...f(0.24)} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#products"
                className="rounded-full bg-brand px-7 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                গুড় দেখুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.question)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-[16px] font-semibold text-ink transition-colors hover:border-ink"
              >
                <FaWhatsapp className="h-5 w-5 text-whatsapp" /> হোয়াটসঅ্যাপ
              </a>
            </motion.div>

            <motion.div
              {...f(0.3)}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted"
            >
              {[
                'ক্যাশ অন ডেলিভারি',
                `ঢাকায় ৳${toBanglaDigits(site.delivery.inside.charge)}`,
                `ঢাকার বাইরে ৳${toBanglaDigits(site.delivery.outside.charge)}`,
                'পছন্দ না হলে ফেরত',
              ].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-brand/60" />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* photo */}
          <motion.div {...f(0.06)} className="mt-10 lg:mt-0">
            <div className="relative">
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{ aspectRatio: '4/5' }}
              >
                <Image
                  src="/images/pot-tree.jpg"
                  alt="কুয়াশা ভোরে খেজুর গাছে রসের হাঁড়ি"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 h-32 w-32 overflow-hidden rounded-full border-4 border-paper sm:h-40 sm:w-40">
                <Image
                  src="/images/patali.jpg"
                  alt="পাটালি গুড়"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-8 pl-28 text-[13px] text-muted sm:pl-36">
              ভোর ৫টা। সূর্য ওঠার আগেই হাঁড়ি নামানো হয়।
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
