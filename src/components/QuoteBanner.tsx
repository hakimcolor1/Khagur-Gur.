import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappGreeting, whatsappLink } from '@/lib/data';

export function QuoteBanner() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div
          className="relative overflow-hidden rounded-xl"
          style={{ aspectRatio: '16/6' }}
        >
          <Image
            src="/images/grove.jpg"
            alt="খেজুর বাগান"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(26,14,8,0.88) 0%, rgba(26,14,8,0.5) 60%, transparent 100%)',
            }}
          />
          <div className="absolute inset-0 flex items-center px-8 sm:px-14">
            <div>
              <p className="font-display text-[1.3rem] leading-snug text-white sm:text-[1.7rem]">
                "শীত মানেই খেজুরের রস,
                <br />
                নতুন গুড়ের পিঠা-পায়েস"
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#order"
                  className="rounded-lg px-5 py-2.5 text-[14px] font-bold text-white"
                  style={{ background: '#c0392b' }}
                >
                  এখনই অর্ডার করুন
                </a>
                <a
                  href={whatsappLink(whatsappGreeting.order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-bold text-white"
                  style={{ background: '#25d366' }}
                >
                  <FaWhatsapp className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
