import type { CollectionConfig } from 'payload';

import { champsCommuns, champsPublication, dossierGalerie, GROUPE_MULTIMEDIA, limiteTaille } from './commun';

/**
 * Galerie photos (8 décembre 2026) : photos réelles de la Convention, jamais de visage généré par
 * IA (CLAUDE.md, règle n° 4). Vignette 640 × 480 pour la grille, grande image 1600 px pour la
 * visionneuse du site.
 */
export const GaleriePhotos: CollectionConfig = {
  slug: 'galerie-photos',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: {
    group: GROUPE_MULTIMEDIA,
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'rubrique', 'date', 'credit', 'actif'],
    description: 'Photos de la Galerie photos du site. Photos réelles uniquement, JPEG, PNG ou WebP, 15 Mo au plus.',
  },
  access: { read: () => true },
  defaultSort: '-date',
  upload: {
    staticDir: dossierGalerie('photos'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    imageSizes: [
      { name: 'vignette', width: 640, height: 480, position: 'attention' },
      { name: 'grand', width: 1600, withoutEnlargement: true },
    ],
    adminThumbnail: 'vignette',
  },
  hooks: { beforeValidate: [limiteTaille(15, 'Photo', 'Réduisez-la (2 000 px de large suffisent) avant de l’envoyer.')] },
  fields: [
    ...champsCommuns('Ex. Remise des kits alimentaires'),
    {
      name: 'alt',
      type: 'text',
      label: 'Description pour les lecteurs d’écran',
      required: true,
      admin: { description: 'Ce que montre la photo, en une phrase (accessibilité). Ne nommez une personne que si vous en êtes certain.' },
    },
    { name: 'legende', type: 'textarea', label: 'Légende (facultatif)', admin: { rows: 2 } },
    { name: 'credit', type: 'text', label: 'Crédit photo', admin: { placeholder: 'Ex. Pôle média de la Convention CRN 2026' } },
    ...champsPublication,
  ],
};
