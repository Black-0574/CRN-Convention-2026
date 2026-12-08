// Galeries multimédia (8 décembre 2026) : libellés, tri, plateformes des liens externes.
import { describe, expect, it } from 'vitest';

import { dateGalerie, libelleLienExterne, libelleRubrique, plateformeDe, rubriquesPresentes, trierGalerie } from '../../src/lib/multimedia';

describe('galeries multimédia', () => {
  it('nomme la plateforme des liens externes sans rien charger', () => {
    expect(plateformeDe('https://www.youtube.com/watch?v=abc')).toBe('YouTube');
    expect(plateformeDe('https://youtu.be/abc')).toBe('YouTube');
    expect(plateformeDe('https://m.facebook.com/watch/?v=1')).toBe('Facebook');
    expect(plateformeDe('https://exemple.org/video')).toBe('la vidéo complète');
    expect(plateformeDe('pas une adresse')).toBe('la vidéo complète');
    expect(libelleLienExterne('https://www.youtube.com/watch?v=abc')).toBe('Voir sur YouTube');
    expect(libelleLienExterne('https://exemple.org/video')).toBe('Voir la vidéo complète');
  });

  it('trie par ordre choisi, puis du plus récent au plus ancien', () => {
    const el = (id: string, date: string, ordre?: number) => ({ id, data: { date, ordre } });
    const tries = trierGalerie([el('a', '2026-12-05'), el('b', '2026-12-07'), el('c', '2026-12-06', 1), el('d', '2026-12-08')]);
    expect(tries.map((e) => e.id)).toEqual(['c', 'd', 'b', 'a']);
  });

  it('liste les rubriques présentes dans l’ordre du programme', () => {
    expect(rubriquesPresentes([{ rubrique: 'plenieres' }, { rubrique: 'action-sociale' }, { rubrique: 'plenieres' }])).toEqual(['action-sociale', 'plenieres']);
    expect(libelleRubrique('jai-soif')).toBe('J’ai soif');
    expect(libelleRubrique('inconnue')).toBe('Autres temps forts');
    expect(dateGalerie('2026-12-05')).toBe('5 décembre 2026');
  });
});
