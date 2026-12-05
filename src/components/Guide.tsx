import Image from 'next/image';
import { benefits, purityTips, toBanglaDigits } from '@/lib/data';
import { Container, Reveal } from './ui';

export function Guide() {
  return (
    <>
      <PurityGuide />
      <Benefits />
    </>
  );
}

function PurityGuide() {
  return (
    <section id="guide" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <figure className="lg:sticky lg:top-24">
              <div
                className="relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '4/5' }}
              >
                <Image
                  src="/images/nolen.png"
                  alt="নলেন পাটালি"
                  fill
                  sizes="(max-width:1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-muted">
                খাঁটি পাটালি ভাঙলে ভেতরটা নরম ও দানাদার।
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-8 border-t border-line pt-6">
                <p className="text-sm text-muted">ক্রেতা গাইড</p>
                <h2
                  className="mt-3 font-display text-ink"
                  style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}
                >
                  খাঁটি গুড় চিনবেন যেভাবে
                </h2>
              </div>
            </Reveal>

            <ol className="divide-y divide-line border-b border-line">
              {purityTips.map((tip, i) => (
                <Reveal
                  as="li"
                  key={tip.title}
                  delay={i * 0.04}
                  className="flex gap-5 py-6"
                >
                  <span className="font-display text-[2rem] leading-none text-brand shrink-0 w-8">
                    {toBanglaDigits(i + 1)}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[1.05rem] text-ink">
                      {tip.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.8] text-muted">
                      {tip.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-sand py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="mb-10 border-t border-line pt-6">
            <p className="text-sm text-muted">পুষ্টিগুণ</p>
            <h2
              className="mt-3 font-display text-ink"
              style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}
            >
              চিনির চেয়ে ভালো, তবে পরিমিত
            </h2>
          </div>
        </Reveal>

        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 0.04}>
              <dt className="font-semibold text-[1rem] text-ink">{b.title}</dt>
              <dd className="mt-1 text-[14px] leading-[1.75] text-muted">
                {b.text}
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal>
          <p className="mt-10 text-[13px] text-muted">
            ডায়াবেটিস থাকলে খাওয়ার আগে চিকিৎসকের পরামর্শ নিন।
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
