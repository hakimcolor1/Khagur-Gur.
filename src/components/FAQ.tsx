'use client';
import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import { faqs } from '@/lib/data';
import { Reveal } from './ui';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="mb-7 border-b-2 pb-3"
          style={{ borderColor: '#2d6a4f' }}
        >
          <h2 className="font-display text-[1.5rem] text-ink sm:text-[1.9rem]">
            সচরাচর জিজ্ঞাসা
          </h2>
          <p className="mt-0.5 text-[13px]" style={{ color: '#6b5a46' }}>
            যা প্রায়ই জানতে চান
          </p>
        </div>

        <div className="max-w-3xl divide-y" style={{ borderColor: '#e6ddd0' }}>
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={faq.question} delay={i * 0.03}>
                <div>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-semibold text-[15px] text-ink">
                      {faq.question}
                    </span>
                    <LuChevronDown
                      className={[
                        'h-5 w-5 shrink-0 transition-transform duration-200',
                        isOpen ? 'rotate-180' : '',
                      ].join(' ')}
                      style={{ color: '#b5451b' }}
                    />
                  </button>
                  {isOpen && (
                    <p
                      className="pb-4 text-[14px] leading-[1.85]"
                      style={{ color: '#6b5a46' }}
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
