import type { IconName } from '../components/shared/Icon.astro';

interface AnnonceMeta {
  categorie: string;
  icone: IconName;
  lienHref?: string;
  lienLabel?: string;
}

// Catégorie déduite du sujet réel de chaque annonce (pas une donnée inventée : elle reprend les
// rubriques déjà existantes du site). Nouvelle annonce sans entrée ici → repli neutre ci-dessous.
const META: Record<string, AnnonceMeta> = {
  'billetterie-ouverte': { categorie: 'Billetterie', icone: 'ticket', lienHref: '/billetterie', lienLabel: 'Voir la billetterie' },
  'revelation-orateurs': { categorie: 'Orateurs', icone: 'people', lienHref: '/orateurs', lienLabel: 'Voir les orateurs' },
  'collecte-action-sociale': { categorie: 'Action sociale', icone: 'heart', lienHref: '/action-sociale', lienLabel: 'En savoir plus' },
};

const DEFAUT: AnnonceMeta = { categorie: 'Convention', icone: 'newspaper' };

interface ChampsAdmin {
  categorie?: string;
  icone?: string;
  lienHref?: string;
  lienLabel?: string;
  article?: string;
}

// Valeurs saisies dans le back-office en priorité (l'icône y est choisie dans la même liste que
// IconName) ; sinon le mapping ci-dessus, pour les fichiers locaux de src/content. Une annonce
// avec un article complet mène à sa page /actualites/<id>.
export const getAnnonceMeta = (id: string, data: ChampsAdmin = {}): AnnonceMeta => {
  const repli = META[id] ?? DEFAUT;
  const base = data.categorie
    ? { categorie: data.categorie, icone: (data.icone as IconName | undefined) ?? repli.icone, lienHref: data.lienHref, lienLabel: data.lienLabel }
    : repli;
  if (!data.article) return base;
  return { ...base, lienHref: lienArticle(id), lienLabel: /communiqu/i.test(base.categorie) ? 'Lire le communiqué' : 'Lire l’article' };
};

export const lienArticle = (id: string) => `/actualites/${id}`;

/**
 * Article saisi en texte simple, blocs séparés par une ligne vide : « ## » intertitre, « ### »
 * sous-titre, « > » citation, lignes commençant par « - » liste à puces, « [Texte](/lien) » seul
 * sur son bloc bouton (appel à candidatures du 13 novembre 2026) ; sinon paragraphe.
 */
export type BlocArticle =
  | { type: 'intertitre' | 'sous-titre' | 'citation' | 'paragraphe'; texte: string }
  | { type: 'liste'; elements: string[] }
  | { type: 'bouton'; texte: string; lien: string };

function bloc(b: string): BlocArticle {
  if (b.startsWith('### ')) return { type: 'sous-titre', texte: b.slice(4).trim() };
  if (b.startsWith('## ')) return { type: 'intertitre', texte: b.slice(3).trim() };
  if (b.startsWith('> ')) return { type: 'citation', texte: b.slice(2).trim() };
  const lignes = b.split(/\r?\n/).map((l) => l.trim());
  if (lignes.every((l) => l.startsWith('- '))) return { type: 'liste', elements: lignes.map((l) => l.slice(2).trim()) };
  const [, libelle, lien] = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(b) ?? [];
  if (libelle && lien && /^(\/|https:\/\/)/.test(lien)) return { type: 'bouton', texte: libelle, lien };
  return { type: 'paragraphe', texte: b };
}

export const blocsArticle = (article: string): BlocArticle[] =>
  article
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map(bloc);

// ——— Page article « site d'information » (8 décembre 2026) ———

/** Morceaux d'un texte : **gras**, [lien](https://… ou /…) et adresses web nues, le reste en clair. */
export type MorceauTexte = { type: 'texte' | 'gras'; texte: string } | { type: 'lien'; texte: string; lien: string };

export function morceauxTexte(texte: string): MorceauTexte[] {
  const resultat: MorceauTexte[] = [];
  const motif = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)|(https?:\/\/[^\s]+?)(?=[.,;:!?)]?(?:\s|$))/g;
  let fin = 0;
  for (const m of texte.matchAll(motif)) {
    const debut = m.index ?? 0;
    if (debut > fin) resultat.push({ type: 'texte', texte: texte.slice(fin, debut) });
    if (m[1]) resultat.push({ type: 'gras', texte: m[1] });
    else if (m[2] && m[3]) resultat.push({ type: 'lien', texte: m[2], lien: m[3] });
    else if (m[4]) resultat.push({ type: 'lien', texte: m[4].replace(/^https?:\/\//, ''), lien: m[4] });
    fin = debut + m[0].length;
  }
  if (fin < texte.length) resultat.push({ type: 'texte', texte: texte.slice(fin) });
  return resultat;
}

/** Temps de lecture en minutes (230 mots par minute, au moins 1). */
export function tempsLecture(...textes: (string | undefined)[]): number {
  const mots = textes.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 230));
}

type ArticleListe = { id: string; data: { ordre: number; article?: string; categorie?: string } };

/**
 * « À lire aussi » : d'abord les articles de la même rubrique, puis les plus récents ; seulement
 * des articles qui ont une page, jamais l'article lui-même.
 */
export function articlesLies<T extends ArticleListe>(courant: T, tous: T[], nombre = 3): T[] {
  const autres = [...tous].filter((a) => a.id !== courant.id && a.data.article).sort((a, b) => a.data.ordre - b.data.ordre);
  const rubrique = courant.data.categorie;
  const memeRubrique = autres.filter((a) => rubrique && a.data.categorie === rubrique);
  return [...memeRubrique, ...autres.filter((a) => !memeRubrique.includes(a))].slice(0, nombre);
}

/** Article précédent (plus ancien) et suivant (plus récent), parmi les articles qui ont une page. */
export function voisins<T extends ArticleListe>(courant: T, tous: T[]): { precedent?: T; suivant?: T } {
  const liste = [...tous].filter((a) => a.data.article).sort((a, b) => a.data.ordre - b.data.ordre);
  const i = liste.findIndex((a) => a.id === courant.id);
  return { suivant: i > 0 ? liste[i - 1] : undefined, precedent: i >= 0 && i < liste.length - 1 ? liste[i + 1] : undefined };
}

/** Article « à la une » : le plus récent coché « À la une », sinon le plus récent qui a une page et un visuel. */
export function articleALaUne<T extends { data: { ordre: number; article?: string; image?: string; aLaUne?: boolean } }>(tous: T[]): T | undefined {
  const tries = [...tous].sort((a, b) => a.data.ordre - b.data.ordre);
  return tries.find((a) => a.data.aLaUne && a.data.article) ?? tries.find((a) => a.data.article && a.data.image);
}
