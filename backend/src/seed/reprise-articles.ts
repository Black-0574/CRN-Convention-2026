import type { Payload } from 'payload';

/**
 * Reprise des actualités existantes dans l'outil de rédaction (8 décembre 2026), une seule fois
 * (journal des actions) : la signature « Par Nom, fonction » placée en tête du corps des articles
 * (articles des jours 1 à 3) est déplacée vers les champs Auteur et Fonction de l'auteur. Le statut
 * « Publié » des actualités existantes est posé par la migration. Rien d'autre n'est modifié.
 */
const ACTION = 'actualités : signatures reprises dans les champs Auteur (outil de rédaction)';

export async function reprendreSignatures(payload: Payload): Promise<void> {
  if ((await payload.count({ collection: 'journal-actions', where: { action: { equals: ACTION } } })).totalDocs) return;
  const { docs } = await payload.find({ collection: 'announcements', depth: 0, limit: 500, pagination: false });
  const reprises: string[] = [];
  for (const a of docs) {
    if (a.auteur || !a.article) continue;
    const [premier, ...reste] = a.article.split(/\n\s*\n/);
    const m = /^Par ([^,\n]+), ([^\n]+)$/.exec((premier ?? '').trim());
    if (!m) continue;
    await payload.update({
      collection: 'announcements',
      id: a.id,
      data: { auteur: m[1]!.trim(), fonctionAuteur: m[2]!.trim(), article: reste.join('\n\n') },
    });
    reprises.push(a.slug ?? String(a.id));
  }
  await payload.create({ collection: 'journal-actions', data: { action: ACTION, collection: 'announcements', details: { reprises } } });
  if (reprises.length) payload.logger.info(`Signatures reprises dans les champs Auteur : ${reprises.join(', ')}.`);
}
