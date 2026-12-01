/**
 * Prix du palier en vigueur recalculé dans le navigateur (1er décembre 2026) : le site est
 * statique, et une bascule tarifaire (ex. Pass Convention Intégral à 180 000 F CFA le 1er décembre
 * à 0 h, heure de Libreville) survient entre deux publications. La fiche produit et les cartes
 * gardaient le prix de la dernière publication alors que le back-office facturait le nouveau.
 *
 * Tout élément portant `data-paliers-prix` (paliers du produit, JSON) voit son prix mis à jour :
 * `[data-prix-xaf]` (montant en F CFA), `[data-prix-eur]` (équivalent en euros, précédé de
 * `data-prefixe` s'il y en a un), et son propre `data-prix` (tri et filtres des listes).
 * Même principe que la vitrine de l'accueil (BoutiqueVitrine.astro).
 */
import { formatEUR, formatXAF, palierEnCours, type Palier } from './boutique';

export function appliquerPaliers(racine: Document | HTMLElement = document, maintenant = new Date()): void {
  racine.querySelectorAll<HTMLElement>('[data-paliers-prix]').forEach((el) => {
    let paliers: Palier[];
    try {
      paliers = JSON.parse(el.dataset.paliersPrix ?? '[]') as Palier[];
    } catch {
      return;
    }
    const palier = palierEnCours(paliers, maintenant);
    if (!palier) return;
    const xaf = el.querySelector<HTMLElement>('[data-prix-xaf]');
    const eur = el.querySelector<HTMLElement>('[data-prix-eur]');
    if (xaf) xaf.textContent = formatXAF(palier.prixXAF);
    if (eur) eur.textContent = `${eur.dataset.prefixe ?? ''}${formatEUR(palier.prixXAF)}`;
    if (el.dataset.prix !== undefined) el.dataset.prix = String(palier.prixXAF);
  });
}

/** Mise à jour immédiate, puis toutes les 30 secondes (page restée ouverte à l'heure d'une bascule). */
export function suivrePaliers(): void {
  if (!document.querySelector('[data-paliers-prix]')) return;
  appliquerPaliers();
  setInterval(() => appliquerPaliers(), 30_000);
}

/** Prix d'un produit à un instant donné : palier en vigueur, sinon le prix connu. */
export const prixEnVigueur = (paliers: readonly Palier[] | undefined, prixConnu: number, maintenant = new Date()): number =>
  palierEnCours(paliers, maintenant)?.prixXAF ?? prixConnu;
