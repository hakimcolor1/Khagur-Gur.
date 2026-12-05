import Image from 'next/image';
import { Container, Reveal } from './ui';

export function Story() {
  return (
    <section id="story" className="bg-sand py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* photos — left */}
          <Reveal className="lg:col-span-5">
            <div className="grid grid-cols-5 gap-3">
              <div
                className="col-span-3 relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '3/4' }}
              >
                <Image
                  src="/images/pots.jpg"
                  alt="মাটির হাঁড়িতে নতুন গুড়"
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-3 pt-10">
                <div
                  className="relative overflow-hidden rounded-xl"
                  style={{ aspectRatio: '1/1' }}
                >
                  <Image
                    src="/images/rosh.png"
                    alt="টাটকা খেজুর রস"
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="relative overflow-hidden rounded-xl"
                  style={{ aspectRatio: '1/1' }}
                >
                  <Image
                    src="/images/boiling.jpg"
                    alt="রস জ্বাল দেওয়া হচ্ছে"
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* text — right */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pt-4">
            <p className="text-sm text-muted">আমাদের গল্প</p>

            <h2
              className="mt-3 font-display text-ink"
              style={{
                fontSize: 'clamp(1.7rem, 3vw, 2.5rem)',
                lineHeight: '1.2',
              }}
            >
              গ্রামের গাছি থেকে সরাসরি আপনার কাছে
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.9] text-muted">
              <p>
                শীত এলে গ্রামের গাছিরা বিকেলে খেজুর গাছ চেঁছে হাঁড়ি বাঁধেন, আর
                ভোর রাতে সেই হাঁড়ি নামান। কাজটা তাঁরা শিখেছেন বাবা-দাদার কাছ
                থেকে।
              </p>
              <p>
                কিন্তু বাজারে এখন চিনি আর হাইড্রোজ মেশানো গুড়ের ভিড়ে তাঁদের
                খাঁটি গুড়ের ন্যায্য দাম মেলে না।
              </p>
              <p>
                তাই আমরা সরাসরি গাছিদের কাছ থেকে গুড় নিই। জ্বাল দেওয়ার সময়
                নিজেরা উপস্থিত থাকি, তারপর প্যাক করে পাঠিয়ে দিই আপনার ঠিকানায়।
                মাঝে কোনো পাইকার নেই।
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
