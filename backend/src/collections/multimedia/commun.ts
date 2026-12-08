import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';

import { APIError, type CollectionBeforeValidateHook, type CollectionConfig, type Field, type PayloadRequest } from 'payload';

/**
 * Rubrique « Multimédia » du back-office (Commanditaire, 8 décembre 2026) : photos, vidéos et
 * audios de la Convention, publiés dans les galeries du site (/multimedia/galerie-*).
 */
export const GROUPE_MULTIMEDIA = 'Multimédia';

/** Dossier des fichiers : à côté des médias du site, dans un sous-dossier par type. */
export const dossierGalerie = (type: string) => (process.env.MEDIA_DIR ? path.join(process.env.MEDIA_DIR, 'galerie', type) : path.join('media', 'galerie', type));

/** Rubriques communes aux trois galeries (filtres du site). */
export const RUBRIQUES_MULTIMEDIA = [
  { label: 'Action sociale', value: 'action-sociale' },
  { label: 'Cultes', value: 'cultes' },
  { label: 'Plénières', value: 'plenieres' },
  { label: 'Académie', value: 'academie' },
  { label: 'Atmosphère prophétique', value: 'atmosphere-prophetique' },
  { label: 'Pastorale', value: 'pastorale' },
  { label: 'Femme 2 Fois — Live', value: 'femme-2-fois' },
  { label: 'J’ai soif', value: 'jai-soif' },
  { label: 'Dîner des Élites', value: 'diner-des-elites' },
  { label: 'Concert pour la vie', value: 'concert' },
  { label: 'Autres temps forts', value: 'autres' },
] as const;

/** Champs communs : titre, date, rubrique, ordre, publication. */
export const champsCommuns = (exempleTitre: string): Field[] => [
  { name: 'titre', type: 'text', label: 'Titre', required: true, admin: { placeholder: exempleTitre } },
  {
    type: 'row',
    fields: [
      { name: 'date', type: 'date', label: 'Date', required: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } } },
      { name: 'rubrique', type: 'select', label: 'Rubrique', required: true, options: [...RUBRIQUES_MULTIMEDIA], admin: { width: '50%' } },
    ],
  },
];

export const champsPublication: Field[] = [
  {
    name: 'actif',
    type: 'checkbox',
    label: 'Publié sur le site',
    defaultValue: true,
    admin: { position: 'sidebar', description: 'Décochez pour retirer l’élément du site sans le supprimer.' },
  },
  {
    name: 'ordre',
    type: 'number',
    label: 'Ordre (facultatif)',
    admin: { position: 'sidebar', description: 'Vide : du plus récent au plus ancien. Un petit nombre place l’élément en premier.' },
  },
];

/**
 * Taille maximale d'un fichier envoyé, avec un message clair (la limite globale de
 * `payload.config.ts` coupe au-delà de 60 Mo).
 */
export const limiteTaille =
  (mo: number, quoi: string, conseil: string): CollectionBeforeValidateHook =>
  ({ req, data }) => {
    const taille = req.file?.size;
    if (taille && taille > mo * 1024 * 1024) {
      throw new APIError(`${quoi} trop lourd\u00a0: ${(taille / 1024 / 1024).toFixed(1).replace('.', ',')} Mo, pour ${mo} Mo au plus. ${conseil}`, 413, null, true);
    }
    return data;
  };

const TYPES_LECTURE: Record<string, string> = { '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.aac': 'audio/aac' };

/**
 * Lecture des vidéos et audios par plages d'octets (8 décembre 2026) : le point d'accès aux
 * fichiers de Payload renvoie toujours le fichier entier (200), ce qui empêche la lecture des
 * vidéos sur iPhone (Safari exige des réponses partielles 206) et l'avance rapide partout. Ce
 * gestionnaire répond aux en-têtes « Range » ; sans plage, il renvoie le fichier entier en
 * annonçant « Accept-Ranges ».
 */
type GestionnaireFichier = NonNullable<Extract<CollectionConfig['upload'], object>['handlers']>[number];

export const lecturePartielle =
  (type: string): GestionnaireFichier =>
  async (req: PayloadRequest, { params }: { params: { filename: string } }): Promise<Response> => {
    const fichier = path.resolve(dossierGalerie(type), path.basename(params.filename));
    let taille: number;
    try {
      taille = (await stat(fichier)).size;
    } catch {
      return Response.json({ errors: [{ message: 'Fichier introuvable.' }] }, { status: 404 });
    }
    const entetes = new Headers({
      'Accept-Ranges': 'bytes',
      'Content-Type': TYPES_LECTURE[path.extname(fichier).toLowerCase()] ?? 'application/octet-stream',
      'Cache-Control': 'public, max-age=86400',
    });
    const plage = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') ?? '');
    if (!plage || (!plage[1] && !plage[2])) {
      entetes.set('Content-Length', String(taille));
      return new Response(Readable.toWeb(createReadStream(fichier)) as ReadableStream, { status: 200, headers: entetes });
    }
    // « bytes=-500 » : les 500 derniers octets ; « bytes=1000- » : de 1000 à la fin.
    const debut = plage[1] ? Number(plage[1]) : Math.max(0, taille - Number(plage[2]));
    const fin = plage[1] && plage[2] ? Math.min(Number(plage[2]), taille - 1) : taille - 1;
    if (debut >= taille || debut > fin) {
      entetes.set('Content-Range', `bytes */${taille}`);
      return new Response(null, { status: 416, headers: entetes });
    }
    entetes.set('Content-Range', `bytes ${debut}-${fin}/${taille}`);
    entetes.set('Content-Length', String(fin - debut + 1));
    return new Response(Readable.toWeb(createReadStream(fichier, { start: debut, end: fin })) as ReadableStream, { status: 206, headers: entetes });
  };
