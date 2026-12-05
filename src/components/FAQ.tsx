"use client";

// Questions and answers that open one at a time. The first one starts open.

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuChevronDown } from "react-icons/lu";
import { faqs } from "@/lib/data";
import { Container, SectionTitle } from "./ui";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle number="০৯" label="প্রশ্নোত্তর" title="যা প্রায়ই জানতে চান" />

        {/* lg:ml-62 lines the list up with the section title on desktop */}
        <div className="divide-y divide-ink/10 border-y border-ink/10 lg:ml-62">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-[1.2rem] text-ink sm:text-[1.3rem]">{faq.question}</span>
                  <LuChevronDown
                    className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-[16px] leading-[1.8] text-muted">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
