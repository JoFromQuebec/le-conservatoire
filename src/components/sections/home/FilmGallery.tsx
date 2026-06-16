"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CarCard } from "@/components/sections/CarCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { galleryCars } from "@/lib/site";
import { dict } from "@/lib/i18n";

export function FilmGallery() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  const { scrollYProgress } = useScroll({
    target: outer,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      if (track.current) {
        setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48));
      }
    };
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      ref={outer}
      className="relative bg-ink-800"
      style={{ height: `${galleryCars.length * 38 + 140}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* Titre */}
        <div className="mb-8 px-6 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <span className="label text-ocre">{dict.gallery.eyebrow}</span>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,3.4rem)] leading-tight tracking-tight text-cream">
                {dict.gallery.title}
              </h2>
            </div>
            <span className="hidden font-mono text-xs uppercase tracking-widest text-brass-bright md:block">
              <span aria-hidden>←</span> défilez <span aria-hidden>→</span>
            </span>
          </div>
        </div>

        {/* Piste horizontale */}
        <motion.div
          ref={track}
          style={{ x }}
          className="flex items-center gap-6 px-6 will-change-transform md:px-10"
        >
          {galleryCars.map((car) => (
            <div key={car.slug} className="w-[260px] shrink-0 sm:w-[300px] md:w-[340px]">
              <CarCard car={car} />
            </div>
          ))}

          {/* Carte finale : tout voir */}
          <div className="flex w-[260px] shrink-0 flex-col items-start justify-center gap-5 sm:w-[300px] md:w-[340px]">
            <p className="font-display text-3xl leading-tight text-cream">
              Trente-six trésors t'attendent.
            </p>
            <MagneticButton href="/collection" variant="solid" dataCursor={dict.nav.explore}>
              {dict.gallery.cta} <span aria-hidden>→</span>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
