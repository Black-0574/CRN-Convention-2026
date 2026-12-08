import { describe, expect, it } from 'vitest';
import { articleALaUne, articlesLies, blocsArticle, morceauxTexte, tempsLecture, voisins } from '../../src/lib/announcements';

// Page article « site d'information » (8 décembre 2026) : gras et liens en ligne, temps de
// lecture, « À lire aussi », article précédent / suivant, article « À la une ».
describe('article premium', () => {
  it('découpe gras, liens et adresses nues, refuse les liens non sûrs', () => {
    expect(morceauxTexte('Un **mot fort** et [le programme](/programme).')).toEqual([
      { type: 'texte', texte: 'Un ' },
      { type: 'gras', texte: 'mot fort' },
      { type: 'texte', texte: ' et ' },
      { type: 'lien', texte: 'le programme', lien: '/programme' },
      { type: 'texte', texte: '.' },
    ]);
    expect(morceauxTexte('Voir https://crn-convention2026.events.')).toEqual([
      { type: 'texte', texte: 'Voir ' },
      { type: 'lien', texte: 'crn-convention2026.events', lien: 'https://crn-convention2026.events' },
      { type: 'texte', texte: '.' },
    ]);
    expect(morceauxTexte('[x](javascript:alert(1))').some((m) => m.type === 'lien' && m.lien.startsWith('javascript'))).toBe(false);
  });

  it('garde les blocs existants (bouton seul sur son bloc, paragraphe sinon)', () => {
    expect(blocsArticle('[Postuler](/contact)')[0]?.type).toBe('bouton');
    expect(blocsArticle('Texte avec [lien](/contact) au milieu.')[0]?.type).toBe('paragraphe');
  });

  it('calcule le temps de lecture (230 mots par minute, au moins 1)', () => {
    expect(tempsLecture('un deux trois')).toBe(1);
    expect(tempsLecture(Array(690).fill('mot').join(' '))).toBe(3);
  });

  const a = (id: string, ordre: number, categorie: string, extra: Record<string, unknown> = {}) => ({
    id,
    data: { ordre, categorie, article: 'Corps.', ...extra } as { ordre: number; categorie: string; article?: string; image?: string; aLaUne?: boolean },
  });
  const tous = [a('j3', -3, 'Plénières'), a('j2', -2, 'Cultes'), a('j1', -1, 'Plénières', { image: '/x.webp' }), a('vieux', 0, 'Communiqué', { article: undefined })];

  it('propose d’abord la même rubrique, jamais l’article lui-même ni une actualité sans page', () => {
    expect(articlesLies(tous[0]!, tous).map((x) => x.id)).toEqual(['j1', 'j2']);
  });

  it('donne le précédent (plus ancien) et le suivant (plus récent)', () => {
    const { precedent, suivant } = voisins(tous[1]!, tous);
    expect(precedent?.id).toBe('j1');
    expect(suivant?.id).toBe('j3');
  });

  it('met à la une l’article coché, sinon le plus récent avec visuel', () => {
    expect(articleALaUne(tous)?.id).toBe('j1');
    expect(articleALaUne([...tous, a('choisi', 5, 'Cultes', { aLaUne: true })])?.id).toBe('choisi');
  });
});
