/**
 * Découpage du corps d'un article en blocs, pour l'aperçu du back-office (8 décembre 2026).
 * Même syntaxe que le site (src/lib/announcements.ts, `blocsArticle`), à garder alignées :
 * blocs séparés par une ligne vide ; « ## » intertitre, « ### » sous-titre, « > » citation,
 * « - » liste, « [Texte](lien) » seul = bouton ; dans le texte, **gras** et [lien](https://…).
 */
export type Bloc =
  | { type: 'paragraphe' | 'intertitre' | 'sous-titre' | 'citation'; texte: string }
  | { type: 'liste'; elements: string[] }
  | { type: 'bouton'; texte: string; lien: string };

export function blocs(article: string | null | undefined): Bloc[] {
  return (article ?? '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b): Bloc => {
      if (b.startsWith('### ')) return { type: 'sous-titre', texte: b.slice(4) };
      if (b.startsWith('## ')) return { type: 'intertitre', texte: b.slice(3) };
      if (b.startsWith('> ')) return { type: 'citation', texte: b.replace(/^> ?/gm, '') };
      const lignes = b.split('\n');
      if (lignes.every((l) => l.startsWith('- '))) return { type: 'liste', elements: lignes.map((l) => l.slice(2)) };
      const bouton = /^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)$/.exec(b);
      if (bouton) return { type: 'bouton', texte: bouton[1]!, lien: bouton[2]! };
      return { type: 'paragraphe', texte: b };
    });
}

/** Morceaux d'un texte : gras (**…**) et liens ([texte](https://… ou /…)), le reste en clair. */
export type Morceau = { type: 'texte' | 'gras'; texte: string } | { type: 'lien'; texte: string; lien: string };

export function morceaux(texte: string): Morceau[] {
  const resultat: Morceau[] = [];
  const motif = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;
  let fin = 0;
  for (const m of texte.matchAll(motif)) {
    if (m.index! > fin) resultat.push({ type: 'texte', texte: texte.slice(fin, m.index) });
    if (m[1]) resultat.push({ type: 'gras', texte: m[1] });
    else resultat.push({ type: 'lien', texte: m[2]!, lien: m[3]! });
    fin = m.index! + m[0].length;
  }
  if (fin < texte.length) resultat.push({ type: 'texte', texte: texte.slice(fin) });
  return resultat;
}

/** Temps de lecture (230 mots par minute, au moins 1 minute). */
export function tempsLecture(...textes: (string | null | undefined)[]): number {
  const mots = textes.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 230));
}
