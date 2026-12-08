import type { Payload } from 'payload';

import { publierAnnonceUneFois, typo, type AnnonceAPublier } from './annonces';

/**
 * « Le Décryptage de la Convention », édition n° 1 (8 décembre 2026) : article et vidéo transmis par
 * le Commanditaire, nouvelle rubrique « Décryptage » des Actualités. Texte repris tel quel (seules
 * la mise en page, la typographie et les coupures de l'export sont corrigées) ; l'invitation à
 * commenter renvoie sous la vidéo (le site n'a pas d'espace de commentaires, choix du
 * Commanditaire). Vidéo : simple lien vers YouTube, rien n'est chargé depuis la plateforme
 * (NF-CNV-001). Visuel : dérogation à la règle 4 validée par le Commanditaire le 8 décembre 2026
 * (voir docs/conformite.md).
 */
const VIDEO = 'https://youtu.be/Xg83P7zCipw';

export const DECRYPTAGE_EDITION_1: AnnonceAPublier = {
  slug: 'decryptage-edition-1-la-cite-le-trone-l-autel',
  titre: typo('Trois jours, et tout le thème est déjà là'),
  texte: typo('« Du Trône à l’autel, de l’autel à la cité. » Le thème de la Convention CRN 2026 aurait pu rester une formule. Les trois premiers jours lui ont donné un visage.'),
  date: '2026-12-08',
  categorie: 'Décryptage',
  icone: 'play',
  seoTitre: typo('Le Décryptage de la Convention CRN 2026 | Édition n° 1 : la cité, le Trône, l’autel'),
  visuel: 'decryptage-edition-1.webp',
  imageAlt: typo('Le Décryptage de la Convention, édition n° 1 : les deux présentateurs sur le plateau, aux couleurs de la Convention CRN 2026. Lire la vidéo sur YouTube.'),
  legendeImage: typo('Le Décryptage de la Convention, édition n° 1 : retour sur les journées du 5 au 7 décembre.'),
  lienVideo: VIDEO,
  article: [
    'Dans cette première édition du Décryptage de la Convention, Trecy et Jovany reviennent sur ce démarrage, du samedi 5 au lundi 7 décembre.',
    `[▶ Regarder le Décryptage sur YouTube](${VIDEO})`,
    '## Samedi : la cité d’abord',
    'À quelques heures du lancement officiel, l’Église Centrale a ouvert ses portes à des familles en difficulté du premier arrondissement de Libreville. Avant les plénières et les grands rassemblements, la première image de la Convention aura donc été celle d’une famille qui repart avec un kit.',
    'Le message allait plus loin que le colis : dire à ces familles qu’elles ne sont pas invisibles. Notre journaliste Nayah Darcy Essanga était sur place. Son reportage est complété par les interviews de la Révérende Estelle Ondo, responsable de l’association Femme 2 Fois, et de l’Évêque Nadia Jocktane, en charge du pôle social et sociétal du CRN.',
    '## Dimanche : le regard tourné vers le Trône',
    'La Convention s’est ouverte officiellement par un culte unique à l’Église Centrale. Ce premier culte pose le point de départ : avant de parler de la cité, on parle de la manière dont chacun regarde Dieu. C’est le premier mot du thème : « Du Trône ». Reportage de Naomie Mombo.',
    '## Lundi : préparer ceux qui conduisent',
    'Lundi, place à la pastorale, le rendez-vous des responsables du CRN. Avant d’envoyer les communautés vers la cité, on prépare ceux qui les conduisent. Le passage du Trône à l’autel engage les dirigeants autant que les fidèles.',
    'La journée s’est poursuivie avec la première plénière, animée par l’Évêque Wilson Ndi. Reportages de Nayah Darcy Essanga, qui a aussi recueilli les impressions de responsables et de personnalités du CRN.',
    '## La question du jour',
    `Quel moment de ces trois premiers jours vous a le plus marqué ? Partagez-le en commentaire [sous la vidéo](${VIDEO}).`,
    '## À venir cette semaine',
    [
      '- **Académie des Sciences Divines** : du 8 au 10 décembre, à l’Église Centrale.',
      '- **Samedi 12 décembre** : la jeunesse a rendez-vous avec J’ai soif.',
      '- Pass et tickets sur [crn-convention2026.events](/boutique/billetterie).',
    ].join('\n'),
  ]
    .map(typo)
    .join('\n\n'),
};

export async function publierDecryptageEdition1(payload: Payload): Promise<void> {
  await publierAnnonceUneFois(payload, DECRYPTAGE_EDITION_1);
}
