import { HeroDrive } from "./HeroDrive";

/**
 * Hero de l'accueil — « La dernière route ».
 * Toute la logique vit dans HeroDrive (moteur canvas piloté au scroll +
 * repli statique). Ce wrapper garde l'import stable pour app/page.tsx.
 */
export function Hero() {
  return <HeroDrive />;
}
