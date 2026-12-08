/**
 * Galeries multimédia (8 décembre 2026) : rubriques communes aux photos, vidéos et audios (mêmes
 * clés que le back-office, backend/src/collections/multimedia/commun.ts), tri et libellés.
 */
export const RUBRIQUES_MULTIMEDIA: Record<string, string> = {
  'action-sociale': 'Action sociale',
  cultes: 'Cultes',
  plenieres: 'Plénières',
  academie: 'Académie',
  'atmosphere-prophetique': 'Atmosphère prophétique',
  pastorale: 'Pastorale',
  'femme-2-fois': 'Femme 2 Fois — Live',
  'jai-soif': 'J’ai soif',
  'diner-des-elites': 'Dîner des Élites',
  concert: 'Concert pour la vie',
  autres: 'Autres temps forts',
};

export const libelleRubrique = (cle: string) => RUBRIQUES_MULTIMEDIA[cle] ?? 'Autres temps forts';

/** Rubriques présentes, dans l'ordre du programme. */
export const rubriquesPresentes = (elements: { rubrique: string }[]) =>
  Object.keys(RUBRIQUES_MULTIMEDIA).filter((cle) => elements.some((e) => e.rubrique === cle));

/** Ordre choisi d'abord (petit nombre en tête), puis du plus récent au plus ancien. */
export function trierGalerie<T extends { data: { ordre?: number; date: string } }>(elements: T[]): T[] {
  return [...elements].sort((a, b) => {
    const oa = a.data.ordre ?? Number.POSITIVE_INFINITY;
    const ob = b.data.ordre ?? Number.POSITIVE_INFINITY;
    return oa !== ob ? oa - ob : b.data.date.localeCompare(a.data.date);
  });
}

const jour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** « 5 décembre 2026 » à partir de « 2026-12-05 ». */
export const dateGalerie = (iso: string) => jour.format(new Date(`${iso}T12:00:00Z`));

/**
 * Nom de la plateforme d'un lien externe, pour le bouton « Voir sur … ↗ » : le lien s'ouvre dans
 * un nouvel onglet, rien n'est chargé depuis la plateforme sur le site (NF-CNV-001).
 */
export function plateformeDe(lien: string): string {
  let hote: string;
  try {
    hote = new URL(lien).hostname.replace(/^www\./, '');
  } catch {
    return 'la vidéo complète';
  }
  if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(hote)) return 'YouTube';
  if (/(^|\.)facebook\.com$|(^|\.)fb\.watch$/.test(hote)) return 'Facebook';
  if (/(^|\.)vimeo\.com$/.test(hote)) return 'Vimeo';
  if (/(^|\.)tiktok\.com$/.test(hote)) return 'TikTok';
  if (/(^|\.)instagram\.com$/.test(hote)) return 'Instagram';
  return 'la vidéo complète';
}

/** Libellé du bouton : « Voir sur YouTube », ou « Voir la vidéo complète ». */
export const libelleLienExterne = (lien: string) => {
  const p = plateformeDe(lien);
  return p === 'la vidéo complète' ? 'Voir la vidéo complète' : `Voir sur ${p}`;
};
