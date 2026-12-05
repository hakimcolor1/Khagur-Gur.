import Image from 'next/image';
import { Reveal } from './ui';

export function Story() {
  return (
    <section id="story" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <div className="mb-8 border-b pb-4 border-line">
          <h2 className="font-display text-[1.5rem] text-ink sm:text-[1.9rem]">
            আমাদের গল্প
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <div
                className="relative overflow-hidden rounded-lg"
                style={{ aspectRatio: '3/4' }}
              >
                <Image
                  src="/images/pots.jpg"
                  alt="মাটির হাঁড়িতে নতুন গুড়"
                  fill
                  sizes="30vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3">
                <div
                  className="relative overflow-hidden rounded-lg"
                  style={{ aspectRatio: '1/1' }}
                >
                  <Image
                    src="/images/rosh.png"
                    alt="টাটকা খেজুর রস"
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="relative overflow-hidden rounded-lg"
                  style={{ aspectRatio: '1/1' }}
                >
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
            <div className="space-y-4 text-[15px] leading-[1.85] text-muted">
              <p className="font-display text-[1.2rem] text-ink">
                শীত এলে গ্রামের গাছিরা বিকেলে গাছ চেঁছে হাঁড়ি বাঁধেন, ভোরে
                নামান।
              </p>
              <p>
                কিন্তু বাজারে চিনি ও হাইড্রোজ মেশানো গুড়ের ভিড়ে তাঁদের খাঁটি
                গুড়ের দাম মেলে না।
              </p>
              <p>
                তাই আমরা সরাসরি গাছিদের কাছ থেকে গুড় নিই — জ্বাল দেওয়ার সময়
                নিজেরা থাকি, তারপর আপনার কাছে পাঠাই। মাঝে কোনো পাইকার নেই।
              </p>

              <div
                className="mt-5 rounded-lg border border-line bg-sand p-4"
                style={{ background: '#fff8f0' }}
              >
                <p className="text-[14px] font-semibold text-ink">
                  কেন আমাদের থেকে নেবেন?
                </p>
                <ul className="mt-2 space-y-1.5">
                  {[
                    'সরাসরি গাছি থেকে — তাজা ও খাঁটি',
                    'কোনো মিডলম্যান নেই',
                    'ক্যাশ অন ডেলিভারি — আগে টাকা নয়',
                    'পছন্দ না হলে ফেরত দেওয়া যাবে',
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-2 text-[13px] text-muted"
                    >
                      <span className="font-bold" style={{ color: '#1a7a3c' }}>
                        ✓
                      </span>{' '}
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
