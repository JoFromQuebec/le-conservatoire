import { CarImage } from "@/components/ui/CarImage";
import type { Car } from "@/data/types";

/**
 * État « visite 360° à venir » pour les voitures qui n'ont pas encore
 * de vidéo d'orbite (réservée aux 6 vedettes pour l'instant). La galerie
 * multi-angles au-dessus reste la façon d'examiner la voiture.
 */
export function Car360Soon({ car }: { car: Car }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--line)] bg-ink-800">
      {/* La voiture, assombrie, en toile de fond */}
      <div className="absolute inset-0 scale-105 opacity-25 blur-[3px]">
        <CarImage car={car} sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45" />

      <div className="relative flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="relative grid h-24 w-24 place-items-center">
          <span
            className="absolute inset-0 rounded-full border border-dashed border-brass/40 motion-safe:animate-spin"
            style={{ animationDuration: "16s" }}
          />
          <span className="absolute inset-[10px] rounded-full border border-brass/15" />
          <span className="font-display text-2xl tracking-tight text-brass-bright">360°</span>
        </div>

        <div>
          <p className="font-display text-xl tracking-tight text-cream">
            Visite 360° en préparation
          </p>
          <p className="mx-auto mt-2 max-w-md font-serif text-sm leading-relaxed text-cream-soft/70">
            L&rsquo;orbite filmée de cette voiture sera ajoutée prochainement. En attendant,
            la galerie ci-dessus en révèle chaque angle.
          </p>
        </div>

        <span className="label rounded-full border border-brass/30 px-4 py-1.5 text-brass-bright">
          Bientôt disponible
        </span>
      </div>
    </div>
  );
}
