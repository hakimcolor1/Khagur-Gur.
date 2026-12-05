import Image from 'next/image';
import { Container, Reveal } from './ui';

export function QuoteBanner() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ aspectRatio: '16/7' }}
          >
            <Image
              src="/images/grove.jpg"
              alt="ভোরের আলোয় খেজুর বাগান"
              fill
              sizes="(max-width:1200px) 100vw, 1100px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/50 to-transparent" />

            <div className="absolute inset-0 flex items-center px-8 sm:px-14">
              <div className="max-w-sm text-white">
                <p className="font-display text-[1.6rem] leading-snug sm:text-[2rem]">
                  "শীত মানেই খেজুরের রস, নতুন গুড়ের পিঠা-পায়েস"
                </p>
                <a
                  href="#order"
                  className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  এখনই অর্ডার করুন
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
