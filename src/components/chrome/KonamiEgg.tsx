"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SEQ = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Easter egg Konami : klaxon vintage + phares qui s'allument. */
export function KonamiEgg() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === SEQ[i]) {
        i++;
        if (i === SEQ.length) {
          i = 0;
          setOn(true);
          const a = document.getElementById("klaxon-audio") as HTMLAudioElement | null;
          if (a) {
            a.currentTime = 0;
            a.play().catch(() => {});
          }
          window.setTimeout(() => setOn(false), 1500);
        }
      } else {
        i = k === SEQ[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <audio id="klaxon-audio" src="/sounds/klaxon.mp3" preload="none" />
      <AnimatePresence>
        {on && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[10001] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Faisceaux de phares */}
            <motion.div
              className="absolute left-[18%] top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,243,208,0.9),transparent_70%)]"
              animate={{ scale: [0.6, 1.3, 0.9], opacity: [0, 1, 0.7] }}
              transition={{ duration: 1.2 }}
            />
            <motion.div
              className="absolute right-[18%] top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,243,208,0.9),transparent_70%)]"
              animate={{ scale: [0.6, 1.3, 0.9], opacity: [0, 1, 0.7] }}
              transition={{ duration: 1.2 }}
            />
            <motion.span
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-display text-[clamp(2rem,8vw,6rem)] italic text-ocre drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]"
            >
              Aaah-ooga !
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
