import Image from 'next/image';
import { processSteps, toBanglaDigits } from '@/lib/data';
import { Container, Reveal } from './ui';

export function Process() {
  return (
    <section
      id="process"
      className="bg-night py-16 text-paper sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal>
          <div className="mb-10 border-t border-white/15 pt-6">
            <p className="text-sm text-night-muted">তৈরি প্রক্রিয়া</p>
            <h2
              className="mt-3 font-display text-paper"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
            >
              বিকেলে হাঁড়ি বাঁধা থেকে দুপুরে পাটালি
            </h2>
          </div>
        </Reveal>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06} className="group">
              <div
                className="relative overflow-hidden rounded-xl"
                style={{ aspectRatio: '4/3' }}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-start gap-3">
                <span className="font-display text-[2.2rem] leading-none text-night-accent/70 shrink-0">
                  {toBanglaDigits(i + 1)}
                </span>
                <div>
                  <p className="text-[11px] text-night-muted">{step.time}</p>
                  <h3 className="mt-0.5 font-display text-[1.15rem] text-paper">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.75] text-night-muted">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
