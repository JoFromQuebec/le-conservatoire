/**
 * Drapeau emoji purement décoratif : toujours masqué aux lecteurs d'écran
 * (le nom du pays est fourni en texte à côté). Évite les « drapeau X X ».
 */
export function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <span aria-hidden className={className}>
      {code}
    </span>
  );
}
