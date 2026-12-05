// Recipe card (photo + ingredients + steps). Change the recipe in data.ts.

import Image from "next/image";
import { LuClock, LuUsers } from "react-icons/lu";
import { recipe, toBanglaDigits } from "@/lib/data";
import { Container, Reveal, SectionLabel } from "./ui";

export function Recipe() {
  return (
    <section id="recipe" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-4xl border border-line bg-white lg:grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-16/10 lg:aspect-auto">
              <Image
                src={recipe.image}
                alt={recipe.title}
                fill
                sizes="(max-width:1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <SectionLabel number="০৬">ঘরোয়া রেসিপি</SectionLabel>
              <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{recipe.title}</h2>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <LuClock className="h-4 w-4" /> {recipe.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LuUsers className="h-4 w-4" /> {recipe.serves}
                </span>
              </div>

              <div className="mt-7 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-[17px] font-semibold text-ink">উপকরণ</h3>
                  <ul className="mt-3 space-y-2 text-[15px] text-muted">
                    {recipe.ingredients.map((ingredient) => (
                      <li key={ingredient} className="flex gap-2">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-ink">প্রণালী</h3>
                  <ol className="mt-3 space-y-2.5 text-[15px] text-muted">
                    {recipe.steps.map((step, i) => (
                      <li key={step} className="flex gap-2.5">
                        <span className="font-semibold text-brand">{toBanglaDigits(i + 1)}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
