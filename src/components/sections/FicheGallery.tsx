"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_EXPO } from "@/lib/motion";

/** Galerie immersive d'une fiche : bande d'images + lightbox plein écran. */
export function FicheGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, close, prev, next]);

  // Au déverrouillage de la modale, on amène le focus sur « Fermer ».
  useEffect(() => {
    if (index !== null) closeBtnRef.current?.focus();
  }, [index]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-3 [scrollbar-width:thin] md:grid md:grid-cols-2 md:overflow-visible">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            data-cursor="Agrandir"
            className="group relative aspect-[3/2] w-[78vw] shrink-0 overflow-hidden rounded-sm border border-brass/15 md:w-auto"
            aria-label={`Agrandir l'image ${i + 1} de ${name}`}
          >
            <Image
              src={src}
              alt={`${name} — vue ${i + 1}`}
              fill
              sizes="(max-width: 768px) 80vw, 45vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-ink/60 text-cream-soft opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              ⤢
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Galerie — ${name}`}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink/95 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-brass/40 text-cream hover:border-ocre hover:text-ocre"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Précédente"
              className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-brass/40 text-cream hover:border-ocre hover:text-ocre md:left-8"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Suivante"
              className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-brass/40 text-cream hover:border-ocre hover:text-ocre md:right-8"
            >
              ›
            </button>

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE_EXPO }}
              className="relative h-[78vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[index]}
                alt={`${name} — vue ${index + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-widest text-cream-soft/70">
              {index + 1} / {images.length} · {name}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
