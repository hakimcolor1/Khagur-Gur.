"use client";

// Photo grid. Tapping a photo opens it full screen; you can move with the arrow buttons,
// the keyboard arrow keys or by swiping, and close with the X, Escape or a tap outside.

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import { gallery } from "@/lib/data";
import { Container, SectionTitle } from "./ui";

const SWIPE_DISTANCE = 70; // px the photo has to be dragged before it changes

export function Gallery() {
  // index of the photo shown full screen, or null when the viewer is closed
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const closeViewer = useCallback(() => setOpenIndex(null), []);

  // +1 = next photo, -1 = previous; wraps around at both ends
  const showSibling = useCallback((direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null) return null;
      return (current + direction + gallery.length) % gallery.length;
    });
  }, []);

  // while the viewer is open: listen for keys and stop the page behind it from scrolling
  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") showSibling(1);
      if (event.key === "ArrowLeft") showSibling(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, closeViewer, showSibling]);

  const openPhoto = openIndex === null ? null : gallery[openIndex];

  return (
    <section id="gallery" className="border-t border-line bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          number="০৭"
          label="গ্যালারি"
          title="বাগান, চুলা আর হাঁড়ির ছবি"
          subtitle="এই মৌসুমে আমাদের গাছিদের কাজের কিছু মুহূর্ত।"
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {gallery.map((photo, i) => (
            <button
              key={photo.src}
              onClick={() => setOpenIndex(i)}
              aria-label={`ছবি বড় করে দেখুন: ${photo.alt}`}
              className="group relative aspect-square overflow-hidden rounded-xl bg-sand sm:rounded-2xl"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/15" />
            </button>
          ))}
        </div>
      </Container>

      {/* full-screen viewer */}
      <AnimatePresence>
        {openPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-70 flex items-center justify-center bg-black/90 p-4"
            onClick={closeViewer}
            role="dialog"
            aria-modal="true"
            aria-label={openPhoto.alt}
          >
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -SWIPE_DISTANCE) showSibling(1);
                if (info.offset.x > SWIPE_DISTANCE) showSibling(-1);
              }}
              className="relative h-[72svh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={openPhoto.src} alt={openPhoto.alt} fill sizes="100vw" className="object-contain" />
            </motion.div>

            <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-white/80">
              {openPhoto.alt}
            </p>

            <button
              onClick={closeViewer}
              aria-label="বন্ধ করুন"
              className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <LuX className="h-6 w-6" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation(); // don't let the click reach the backdrop and close the viewer
                showSibling(-1);
              }}
              aria-label="আগের ছবি"
              className="absolute left-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <LuChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                showSibling(1);
              }}
              aria-label="পরের ছবি"
              className="absolute right-2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <LuChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
