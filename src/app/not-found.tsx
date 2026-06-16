import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-cream">
      <div className="guilloche pointer-events-none absolute inset-0 opacity-40" />
      <div className="vignette pointer-events-none absolute inset-0" />
      <div className="relative">
        <p className="numeral text-[clamp(6rem,22vw,16rem)] leading-none text-brass/25">404</p>
        <p className="label mb-4 text-ocre">Disparue sans laisser de trace</p>
        <h1 className="mx-auto max-w-xl font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-tight tracking-tight text-balance">
          Cette voiture demeure introuvable — comme La Voiture Noire.
        </h1>
        <p className="mx-auto mt-5 max-w-md font-serif text-cream-soft/70">
          La page que vous cherchez s'est évaporée dans les archives. Revenez vers la
          lumière du showroom.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton href="/" variant="solid" dataCursor="Accueil">
            Retour au Conservatoire →
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
