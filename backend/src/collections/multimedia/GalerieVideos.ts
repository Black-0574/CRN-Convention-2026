import type { CollectionConfig } from 'payload';

import { champsCommuns, champsPublication, dossierGalerie, GROUPE_MULTIMEDIA, lecturePartielle, limiteTaille } from './commun';

/**
 * Fichiers des vidéos hébergées (8 décembre 2026) : extraits courts en MP4, lus sur le site
 * depuis le back-office (aucun service externe, NF-CNV-001).
 */
export const GalerieVideosFichiers: CollectionConfig = {
  slug: 'galerie-videos-fichiers',
  labels: { singular: 'Fichier vidéo', plural: 'Fichiers vidéo' },
  admin: {
    group: GROUPE_MULTIMEDIA,
    description: 'Fichiers MP4 des vidéos hébergées (50 Mo au plus). Ils se choisissent ou s’envoient depuis la fiche d’une vidéo.',
  },
  access: { read: () => true },
  upload: { staticDir: dossierGalerie('videos'), mimeTypes: ['video/mp4'], handlers: [lecturePartielle('videos')] },
  hooks: {
    beforeValidate: [limiteTaille(50, 'Vidéo', 'Envoyez un extrait de 2 minutes au plus, en MP4 H.264 720p, ou utilisez un lien externe pour une vidéo longue.')],
  },
  fields: [],
};

const LIEN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;

/**
 * Galerie vidéos (8 décembre 2026, décision du Commanditaire) : vidéo hébergée (extrait court) lue
 * sur le site, et/ou lien externe (« Voir sur YouTube ↗ ») qui ouvre la plateforme dans un nouvel
 * onglet. Rien n'est chargé depuis YouTube sur le site : l'affiche est toujours envoyée ici.
 */
export const GalerieVideos: CollectionConfig = {
  slug: 'galerie-videos',
  labels: { singular: 'Vidéo', plural: 'Vidéos' },
  admin: {
    group: GROUPE_MULTIMEDIA,
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'rubrique', 'date', 'actif'],
    description: 'Vidéos de la Galerie vidéos du site : un extrait hébergé ici, un lien vers la vidéo complète (YouTube…), ou les deux.',
  },
  access: { read: () => true },
  defaultSort: '-date',
  fields: [
    ...champsCommuns('Ex. Temps fort du culte unique'),
    { name: 'description', type: 'textarea', label: 'Description (facultatif)', admin: { rows: 3 } },
    {
      name: 'affiche',
      type: 'upload',
      relationTo: 'media',
      label: 'Image d’affiche',
      required: true,
      admin: { description: 'Image montrée avant la lecture (16:9 de préférence). Obligatoire : le site n’affiche aucune miniature venant de YouTube.' },
    },
    {
      name: 'fichier',
      type: 'upload',
      relationTo: 'galerie-videos-fichiers',
      label: 'Vidéo hébergée (extrait)',
      admin: { description: 'MP4, 2 minutes et 50 Mo au plus. Lue directement sur le site.' },
    },
    {
      name: 'lienExterne',
      type: 'text',
      label: 'Lien vers la vidéo complète (facultatif)',
      admin: { placeholder: 'https://www.youtube.com/watch?v=…', description: 'Le site affiche un bouton qui ouvre ce lien dans un nouvel onglet ; rien n’est chargé depuis la plateforme.' },
      validate: (valeur: string | null | undefined, { siblingData }: { siblingData: { fichier?: unknown } }) => {
        if (valeur && !LIEN.test(valeur.trim())) return 'Indiquez une adresse complète commençant par https://';
        if (!valeur && !siblingData?.fichier) return 'Ajoutez une vidéo hébergée ou un lien vers la vidéo complète.';
        return true;
      },
    },
    { name: 'duree', type: 'text', label: 'Durée (facultatif)', admin: { placeholder: 'Ex. 1 min 45' } },
    ...champsPublication,
  ],
};
