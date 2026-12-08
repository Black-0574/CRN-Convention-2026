import type { CollectionConfig } from 'payload';

import { champsCommuns, champsPublication, dossierGalerie, GROUPE_MULTIMEDIA, lecturePartielle, limiteTaille } from './commun';

/**
 * Galerie audios (8 décembre 2026) : enseignements, prédications et chants de la Convention, en
 * MP3 ou M4A, écoutés sur le site depuis le back-office (aucun service externe).
 */
export const GalerieAudios: CollectionConfig = {
  slug: 'galerie-audios',
  labels: { singular: 'Audio', plural: 'Audios' },
  admin: {
    group: GROUPE_MULTIMEDIA,
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'rubrique', 'date', 'actif'],
    description: 'Audios de la Galerie audios du site. MP3 ou M4A, 30 Mo au plus.',
  },
  access: { read: () => true },
  defaultSort: '-date',
  upload: { staticDir: dossierGalerie('audios'), mimeTypes: ['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac'], handlers: [lecturePartielle('audios')] },
  hooks: { beforeValidate: [limiteTaille(30, 'Audio', 'Exportez-le en MP3 à 96 ou 128 kbit/s : une heure tient alors en 30 Mo environ.')] },
  fields: [
    ...champsCommuns('Ex. Enseignement de l’Académie — Bâtisseurs d’Autels'),
    { name: 'description', type: 'textarea', label: 'Description (facultatif)', admin: { rows: 3 } },
    { name: 'intervenants', type: 'relationship', relationTo: 'speakers', hasMany: true, label: 'Orateurs (facultatif)' },
    { name: 'duree', type: 'text', label: 'Durée (facultatif)', admin: { placeholder: 'Ex. 52 min' } },
    ...champsPublication,
  ],
};
