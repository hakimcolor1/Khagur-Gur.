import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappGreeting, whatsappLink } from '@/lib/data';
import { Reveal } from './ui';

export function QuoteBanner() {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ minHeight: '240px' }}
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
                  'linear-gradient(135deg, rgba(22,14,6,0.9) 0%, rgba(22,14,6,0.6) 50%, rgba(22,14,6,0.3) 100%)',
              }}
            />
            <div className="absolute inset-0 flex items-center px-8 py-10 sm:px-14">
              <div>
                <p
                  className="font-display leading-snug text-white"
                  style={{ fontSize: 'clamp(1.3rem, 3vw, 1.9rem)' }}
                >
                  "শীত মানেই খেজুরের রস,
                  <br />
                  নতুন গুড়ের পিঠা আর পায়েস"
                </p>
                <p className="mt-3 text-[14px]" style={{ color: '#bfaa94' }}>
                  প্রিয়জনকে উপহার দিন — আমরা সরাসরি তাঁর ঠিকানায় পাঠিয়ে দেব।
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#order"
                    className="rounded-lg px-5 py-2.5 text-[14px] font-bold text-white"
                    style={{ background: '#b5451b' }}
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
        </Reveal>
      </div>
    </section>
  );
}
