import Image from 'next/image';
import { processSteps, toBanglaDigits } from '@/lib/data';
import { Reveal } from './ui';

export function Process() {
  return (
    <section
      id="process"
      className="py-12 sm:py-16"
      style={{ background: '#160e06' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="mb-8 border-b pb-3"
          style={{ borderColor: '#ffffff20' }}
        >
          <h2
            className="font-display text-[1.5rem] sm:text-[1.9rem]"
            style={{ color: '#fffdf7' }}
          >
            কীভাবে তৈরি হয়
          </h2>
          <p className="mt-1 text-[13px]" style={{ color: '#bfaa94' }}>
            বিকেল থেকে দুপুর — প্রতিদিনের চারটি ধাপ, পুরোটাই হাতে
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <div
                className="rounded-xl overflow-hidden"
                style={{ background: '#221508' }}
              >
                <div className="relative" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width:640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="font-display text-[1.6rem] font-bold leading-none"
                      style={{ color: '#d9a865' }}
                    >
                      {toBanglaDigits(i + 1)}
                    </span>
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-semibold"
                      style={{ background: '#160e06', color: '#bfaa94' }}
                    >
                      {step.time}
                    </span>
                  </div>
                  <h3
                    className="font-semibold text-[14px] leading-snug"
                    style={{ color: '#fffdf7' }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mt-1.5 text-[12px] leading-relaxed"
                    style={{ color: '#bfaa94' }}
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
