import Image from "next/image";
import { CarPlate } from "./CarPlate";
import type { Car } from "@/data/types";
import { cn } from "@/lib/utils";
import { accentColor } from "@/lib/taxonomy";

/** Placeholder flou (couleur d'accent) le temps du chargement de la photo. */
function blurFor(accent: Car["accent"]): string {
  const c = accentColor(accent);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='8' height='5'><rect width='8' height='5' fill='%23161310'/><rect width='8' height='5' fill='${c.replace("#", "%23")}' opacity='0.35'/></svg>`;
  return `data:image/svg+xml,${svg}`;
}

/**
 * Photo d'archive de la voiture (next/image, object-cover) avec repli
 * automatique sur la plaque SVG générative si aucune image n'est fournie.
 */
export function CarImage({
  car,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  className,
}: {
  car: Pick<Car, "image" | "accent" | "slug" | "name">;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (car.image) {
    return (
      <Image
        src={car.image}
        alt={car.name}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={blurFor(car.accent)}
        className={cn("object-cover", className)}
      />
    );
  }
  return <CarPlate accent={car.accent} uid={car.slug} className="h-full w-full" />;
}
