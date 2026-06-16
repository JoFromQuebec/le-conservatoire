"use client";

import { useRouter } from "next/navigation";
import { cars } from "@/data/cars";
import { cn } from "@/lib/utils";

/** « Visite au hasard » : ouvre la fiche d'une voiture aléatoire. */
export function RandomCarButton({ className }: { className?: string }) {
  const router = useRouter();
  const surprise = () => {
    const car = cars[Math.floor(Math.random() * cars.length)];
    router.push(`/collection/${car.slug}`);
  };
  return (
    <button
      type="button"
      onClick={surprise}
      data-cursor="Au hasard"
      aria-label="Découvrir une voiture au hasard"
      className={cn(
        "group grid h-9 w-9 place-items-center rounded-full border border-[var(--line-strong)] text-[var(--fg)] transition-colors hover:border-ocre hover:text-ocre",
        className,
      )}
    >
      <span className="text-sm leading-none transition-transform duration-500 group-hover:rotate-[360deg]">
        ⚄
      </span>
    </button>
  );
}
