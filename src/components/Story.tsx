import Image from 'next/image';
import { Reveal } from './ui';

export function Story() {
  return (
    <section id="story" className="bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="mb-8 border-b-2 pb-3"
          style={{ borderColor: '#2d6a4f' }}
        >
          <h2 className="font-display text-[1.5rem] text-ink sm:text-[1.9rem]">
            আমাদের গল্প
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="grid grid-cols-5 gap-3">
              <div
                className="col-span-3 relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '3/4' }}
              >
                <Image
                  src="/images/pots.jpg"
                  alt="মাটির হাঁড়িতে নতুন গুড়"
                  fill
                  sizes="35vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-3">
                <div className="relative overflow-hidden rounded-xl flex-1">
                  <Image
                    src="/images/rosh.png"
                    alt="টাটকা খেজুর রস"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative overflow-hidden rounded-xl flex-1">
                  <Image
                    src="/images/boiling.jpg"
                    alt="রস জ্বাল দেওয়া হচ্ছে"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="space-y-4 text-[15px] leading-[1.9]"
              style={{ color: '#6b5a46' }}
            >
              <p className="font-display text-[1.3rem] leading-snug text-ink">
                শীত এলে গ্রামের গাছিরা বিকেলে গাছ চেঁছে হাঁড়ি বাঁধেন, ভোরে
                নামান।
              </p>
              <p>
                কিন্তু বাজারে চিনি ও হাইড্রোজ মেশানো গুড়ের ভিড়ে তাঁদের খাঁটি
                গুড়ের দাম মেলে না। তাই আমরা সরাসরি গাছিদের কাছ থেকে গুড় নিই —
                মাঝে কোনো পাইকার নেই।
              </p>
              <p>
                জ্বাল দেওয়ার সময় নিজেরা থাকি, তারপর আপনার কাছে পাঠাই। তাজা,
                খাঁটি, সরাসরি।
              </p>

              {/* simple highlight box */}
              <div
                className="mt-4 rounded-xl border-l-4 p-4"
                style={{ background: '#fef9ee', borderColor: '#d4a017' }}
              >
                <p className="font-semibold text-[14px] text-ink">
                  গাছি পরিবার সরাসরি উপকৃত হন
                </p>
                <p className="mt-1 text-[13px]">
                  আমরা গাছিদের ন্যায্য দাম দিই। তাঁরা যত বেশি বিক্রি করতে পারেন,
                  তত বেশি আয় হয়।
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
