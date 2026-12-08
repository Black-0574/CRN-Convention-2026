import type { Payload } from 'payload';

import { publierAnnonceUneFois, typo, type AnnonceAPublier } from './annonces';

/**
 * Premiers articles de la Convention, jours 1 à 3 (samedi 5 au lundi 7 décembre 2026), rédigés
 * par le pôle média de la Convention et transmis par le Commanditaire le 8 décembre 2026. Texte
 * repris tel quel (seules la mise en page, la typographie et les coupures de ligne de l'export
 * PDF sont corrigées). Rubriques : Action sociale, Cultes, Pastorale, Plénières (filtres de la
 * page Actualités). Photos du Commanditaire (8 décembre 2026) pour l’action sociale, le culte
 * unique et la plénière ; la pastorale s’est tenue à huis clos : pas de photo.
 */
const article = (blocs: string[]) => blocs.map(typo).join('\n\n');
const SIGNATURE_ESSANGA = 'Par Nayah Darcy ESSANGA, journaliste — Pôle média de la Convention CRN 2026';
const SIGNATURE_MOMBO = 'Par Naomie MOMBO, journaliste — Pôle média de la Convention CRN 2026';

export const ARTICLES_JOURS_1_3: AnnonceAPublier[] = [
  {
    slug: 'jour-1-la-solidarite-en-ouverture',
    titre: typo('Convention CRN 2026 : la solidarité en ouverture'),
    texte: typo('À la veille du lancement officiel, des familles en difficulté du 1er arrondissement de Libreville ont reçu des kits alimentaires à CRN Église Centrale.'),
    date: '2026-12-05',
    categorie: 'Action sociale',
    icone: 'heart',
    visuel: 'jour-1-action-sociale.webp',
    imageAlt: typo('Remise d’un kit alimentaire à un bénéficiaire, lors de l’action sociale du samedi 5 décembre 2026 à CRN Église Centrale : distribution de kits alimentaires à 100 familles économiquement faibles du 1er arrondissement.'),
    article: article([
      SIGNATURE_ESSANGA,
      '### À Libreville, des familles du 1er arrondissement reçoivent des kits alimentaires à la veille de la Convention',
      'Avant les chants et les prédications, la Convention CRN 2026 s’est ouverte par un geste concret. Samedi matin, à quelques heures du lancement officiel du rassemblement, des familles en difficulté du 1er arrondissement de Libreville ont reçu des kits alimentaires à CRN Église Centrale.',
      'La cérémonie s’est déroulée en présence de plusieurs autorités religieuses et locales :',
      [
        '- l’Évêque Général du CRN, le Dr Mike Jocktane ;',
        '- le Vicaire Général National, l’Évêque François Rabenkogo ;',
        '- l’Évêque Michel Ambouroué ;',
        '- le 2e maire adjoint du 1er arrondissement, M. MINTSA ANGO Josselyn Verdaly.',
      ].join('\n'),
      'Des membres du corps pastoral des églises CRN et les chefs des différents quartiers de l’arrondissement étaient également présents, signe de l’implication des autorités locales dans cette initiative.',
      'L’action a été initiée par l’Évêque Nadia Jocktane, responsable du pôle social et sociétal du CRN et fondatrice de l’association Femme 2 fois. Elle était représentée par la Révérende Estelle Ondo, responsable de l’association.',
      'Au-delà de l’aide matérielle, les organisateurs ont voulu porter un message : rappeler à ces familles que leurs difficultés ne les rendent pas invisibles. Il s’agissait de leur témoigner l’amour de Dieu et de leur montrer qu’Il peut susciter des personnes, parfois inconnues, pour leur faire du bien.',
      'Ce premier acte fait écho au thème de l’édition : « Du Trône à l’autel, de l’autel à la cité ». Avant même son ouverture, la Convention est allée à la rencontre de la cité.',
      '> « C’est aussi cela, Christ Révélé aux Nations. »',
      'La Convention CRN 2026 se poursuit jusqu’au 13 décembre à Libreville. Programme complet sur crn-convention2026.events.',
      '[Voir le programme](/programme)',
    ]),
  },
  {
    slug: 'jour-2-un-culte-sous-le-signe-de-la-soif-de-dieu',
    titre: typo('Couverture de la grande Convention annuelle des ministères CRN : un culte placé sous le signe de la soif de Dieu'),
    texte: typo('Sous l’égide de l’Évêque Général, Dr Mike Steeve JOCKTANE, un culte unique a marqué le lancement de la Convention. L’Évêque Dr Robert ONDOA ENYEGUE y a apporté le premier temps de prédication.'),
    date: '2026-12-06',
    categorie: 'Cultes',
    icone: 'flame',
    visuel: 'jour-2-culte-unique.webp',
    imageAlt: typo('Culte unique d’ouverture de la Convention CRN 2026 : un orateur s’adresse à l’assemblée depuis l’estrade, devant le décor de la Convention.'),
    article: article([
      SIGNATURE_MOMBO,
      'Sous l’égide de l’Évêque Général, Dr Mike Steeve JOCKTANE, s’est tenu un culte unique marquant le lancement de la grande Convention annuelle des ministères CRN. Un rendez-vous spirituel qui ouvre une nouvelle saison de communion, d’élévation et de recherche de la présence de Dieu.',
      'La rencontre a également été marquée par des temps de louange, d’adoration et d’annonces, avec une attention particulière portée à la plateforme « J’ai soif », prévue pour le samedi suivant. Un rendez-vous qui s’inscrit dans la dynamique spirituelle de cette saison et qui invite chacun à approfondir sa quête de Dieu.',
      'Un chant spécial intitulé « Père céleste », interprété par le groupe Porte des Cieux, est ensuite venu rappeler à l’assemblée Celui vers qui s’élèvent ses cris et ses aspirations durant cette Convention.',
      'Pour ce premier temps de prédication, l’Évêque Dr Robert ONDOA ENYEGUE a partagé son enthousiasme pour ce rendez-vous spirituel, déclarant : « La convention est l’un des programmes de mon agenda que j’attends avec hâte. »',
      'S’appuyant sur le thème « Du trône à l’autel et de l’autel à la cité », tiré du Psaume 47:9, l’orateur a rappelé la souveraineté de Dieu et son engagement à accomplir ses desseins dans la vie de ceux qu’Il a appelés.',
      '« Dieu fera tout pour que vous soyez ce qu’il a prédestiné que vous soyez », a-t-il affirmé, invitant chacun à garder confiance dans le projet divin, au-delà des circonstances et des réalités présentes.',
      'Il a également souligné une vérité essentielle : « Ta vision du Seigneur va déterminer comment tu vas vivre sur terre. » Une parole qui interpelle sur l’importance de la perception que chacun entretient de Dieu, car celle-ci influence profondément sa marche, ses choix et son engagement.',
      'Ce culte d’ouverture aura ainsi posé les premières bases d’une Convention placée sous le signe de la révélation et de l’accomplissement des desseins de Dieu. Une invitation adressée à chacun à s’approcher davantage du Père et à vivre pleinement ce qu’Il a préparé.',
      'L’heure est désormais à la mobilisation ! Que chacun prenne pleinement part à cette grande rencontre, avec un cœur disposé, une foi renouvelée et une soif profonde de la présence de Dieu. Ne venons pas simplement assister à des cultes, venons à la rencontre de Celui qui transforme les vies, restaure les destinées et révèle les projets qu’Il a préparés pour chacun de nous. Du trône à l’autel, de l’autel à la cité, que cette Convention soit le point de départ d’un nouvel élan spirituel qui se traduira jusque dans nos familles, nos communautés et notre société.',
      'La Convention est lancée : sommes-nous prêts à vivre pleinement ce que Dieu a préparé pour nous ?',
    ]),
  },
  {
    slug: 'jour-3-une-pastorale-strategique',
    titre: typo('Convention 2026 : une pastorale stratégique pour préparer les acteurs de la vision'),
    texte: typo('Au lendemain du lancement officiel, la pastorale a réuni évêques, pasteurs, assistants-pasteurs et excellences de CRN autour de l’Évêque Général, le Dr Mike JOCKTANE.'),
    date: '2026-12-07',
    categorie: 'Pastorale',
    icone: 'people',
    article: article([
      SIGNATURE_ESSANGA,
      'La Convention 2026 bat son plein et les différents programmes s’enchaînent. Au lendemain de son lancement officiel, la journée a été marquée par un temps fort : la pastorale.',
      'La pastorale a réuni l’ensemble des évêques, pasteurs, assistants-pasteurs et excellences de Christ Révélé aux Nations (CRN) présents à Libreville. Organisée dès les premiers jours de la Convention, cette rencontre revêt une importance particulière. Elle constitue un cadre privilégié pour transmettre aux responsables d’églises des orientations et des instructions spécifiques, en lien avec le thème de cette édition : « Du trône à l’autel et de l’autel à la cité ».',
      'Ce temps stratégique, placé sous la direction de l’Évêque Général, le Dr Mike JOCKTANE, s’est déroulé en présence de plusieurs orateurs de la Convention : l’Évêque Nadia JOCKTANE, l’Évêque François RABENKOGO, l’Évêque Michel AMBOUROUE, l’Évêque Robert ONDOA, l’Évêque Wilson NDI ainsi que le Révérend Prophète Jek KALOMBO.',
      'À travers cette rencontre, il s’agit de rappeler que l’accomplissement de la vision nécessite également des responsables formés, instruits et disposés à porter les orientations reçues. Car le passage du trône à l’autel, puis de l’autel à la cité, engage aussi bien les dirigeants que les communautés qu’ils conduisent.',
      'La Convention 2026 se poursuit ainsi avec des moments de communion, d’instruction et d’édification, au service d’une vision appelée à transformer les nations.',
    ]),
  },
  {
    slug: 'jour-3-premiere-pleniere-appartenance-a-jesus-christ',
    titre: typo('Convention 2026 : approfondir notre compréhension de l’appartenance à Jésus-Christ'),
    texte: typo('Lors de la première plénière, l’Évêque Wilson NDI a conduit l’assemblée dans une réflexion sur notre appartenance à Jésus-Christ et sur ce qu’elle représente véritablement.'),
    date: '2026-12-07',
    categorie: 'Plénières',
    icone: 'book',
    visuel: 'jour-3-premiere-pleniere.webp',
    imageAlt: typo('Plénière de la Convention CRN 2026 : un évêque en tenue violette prêche, micro en main, aux côtés d’une intervenante, devant l’assemblée.'),
    article: article([
      SIGNATURE_ESSANGA,
      'Les rendez-vous marquant le début de la Convention 2026 se poursuivent, avec des temps d’enseignement qui invitent à une compréhension toujours plus profonde de notre foi.',
      'Après l’intervention de l’Évêque Robert ONDOA, c’est au tour de l’Évêque Wilson NDI de prendre la parole à l’occasion de cette première plénière. À travers son discours, l’orateur nous conduit dans une réflexion autour de notre appartenance à Jésus-Christ et de ce qu’elle représente véritablement.',
      '> « Il n’existe aucun humain qui soit en dehors de Christ. »',
      'Ces paroles de l’orateur du jour résonnent comme une véritable alerte intérieure, nous invitant à reconsidérer notre rapport à Christ et à prendre conscience de la portée de son œuvre.',
      'En effet, notre appartenance à Jésus-Christ ne dépend pas de nous, mais de qui Il est et du rôle qu’Il a joué dans le rapprochement entre Dieu et l’humanité. C’est dans cette perspective que l’Évêque Wilson NDI affirme : « Jésus est l’union entre Dieu et l’homme. »',
      'Un enseignement qui nous rappelle ainsi que Christ est au centre de notre relation avec Dieu et nous appelle à approfondir notre compréhension de cette appartenance.',
    ]),
  },
];

/** Publie les quatre articles, dans l'ordre chronologique : le plus récent se retrouve en tête. */
export async function publierArticlesJours1a3(payload: Payload): Promise<void> {
  for (const a of ARTICLES_JOURS_1_3) await publierAnnonceUneFois(payload, a);
}
