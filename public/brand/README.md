# Identité — Icônes de l'application

## Fichiers installés
| Fichier | Rôle (convention Next.js, aucun code requis) |
|---|---|
| `src/app/icon.svg` | Favicon / onglet de navigateur (net à toute taille). Next génère `<link rel="icon">`. |
| `src/app/apple-icon.png` (180×180) | **Icône d'app Apple** (écran d'accueil iOS / « Ajouter à l'écran d'accueil »). Next génère `<link rel="apple-touch-icon">`. |
| `public/brand/le-conservatoire-icon-1024.png` | Master 1024×1024 (App Store, exports). |

Rien à brancher : dès que les fichiers sont là, Next.js insère les bonnes balises au build.

## Palette (rappel)
Encre `#16130F` · Laiton `#B08D57` · Ocre `#C8962A`. Monogramme « C » Art Déco, double filet laiton, halo de projecteur, moyeu de roue.

## Remplacer par l'image exacte générée (Higgsfield)
La version installée est une **recréation vectorielle** du concept. Pour utiliser l'image raster exacte choisie dans Higgsfield :
1. Télécharge la variante choisie depuis le panneau Higgsfield (bouton de téléchargement).
2. Enregistre-la (idéalement 1024×1024, fond plein, sans coins arrondis) sous **`src/app/apple-icon.png`** (remplace le fichier existant).
3. Optionnel : garde une copie dans `public/brand/`.

iOS applique lui-même le masque arrondi : fournis un carré plein, sans transparence.
