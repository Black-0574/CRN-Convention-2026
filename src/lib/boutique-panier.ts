/**
 * Panier côté navigateur (localStorage, avec repli en mémoire si le stockage est indisponible) :
 * simple commodité de saisie. Le serveur revérifie tout à la commande (prix du palier en vigueur,
 * stock, quotas) : rien de ce qui est stocké ici ne fait foi.
 *
 * Prix (1er décembre 2026) : une ligne garde les paliers de son produit, et son prix est relu au
 * palier en vigueur à chaque lecture ; avant la commande, le panier est en plus aligné sur le
 * catalogue du back-office (`actualiserPrixPanier`), pour les paniers remplis avant ce changement.
 */
import { palierEnCours, type Palier } from './boutique';

export interface LignePanier {
  varianteId: number;
  slug: string;
  nom: string;
  variante: string;
  prixXAF: number;
  quantite: number;
  nominatif: boolean;
  ageMin: number | null;
  ageMax: number | null;
  /** Articles du kit dont la taille est à choisir par chaque titulaire. */
  kitTailles: { nom: string; tailles: string[] }[];
  /** Article physique, ou pass avec kit : un mode de livraison est demandé à la commande. */
  aLivrer?: boolean;
  photo: string | null;
  /** Paliers du produit : le prix suit le palier en vigueur (absent des paniers anciens). */
  paliers?: Palier[];
}

const CLE = 'crn-boutique-panier-v1';
const EVENEMENT = 'crn:panier';
let memoire: LignePanier[] = [];

const auPalierEnVigueur = (lignes: LignePanier[], maintenant = new Date()) =>
  lignes.map((l) => {
    const palier = palierEnCours(l.paliers, maintenant);
    return palier && palier.prixXAF !== l.prixXAF ? { ...l, prixXAF: palier.prixXAF } : l;
  });

export function lirePanier(): LignePanier[] {
  try {
    const brut = localStorage.getItem(CLE);
    return auPalierEnVigueur(brut ? (JSON.parse(brut) as LignePanier[]) : []);
  } catch {
    return auPalierEnVigueur(memoire);
  }
}

function ecrire(lignes: LignePanier[]) {
  memoire = lignes;
  try {
    localStorage.setItem(CLE, JSON.stringify(lignes));
  } catch {
    /* stockage indisponible (navigation privée) : panier en mémoire pour cette page */
  }
  window.dispatchEvent(new CustomEvent(EVENEMENT, { detail: lignes }));
}

export function ajouter(ligne: LignePanier) {
  const lignes = lirePanier();
  const existante = lignes.find((l) => l.varianteId === ligne.varianteId);
  if (existante) existante.quantite = Math.min(20, existante.quantite + ligne.quantite);
  else lignes.push(ligne);
  ecrire(lignes);
}

export function changerQuantite(varianteId: number, quantite: number) {
  const lignes = lirePanier()
    .map((l) => (l.varianteId === varianteId ? { ...l, quantite: Math.max(0, Math.min(20, quantite)) } : l))
    .filter((l) => l.quantite > 0);
  ecrire(lignes);
}

export const vider = () => ecrire([]);

/**
 * Aligne les prix du panier sur le catalogue du back-office (prix du palier en vigueur, paliers).
 * Renvoie les lignes dont le prix a changé ; en cas d'échec réseau, rien ne change (le serveur
 * recalcule de toute façon le prix à la commande).
 */
export async function actualiserPrixPanier(api: string): Promise<{ nom: string; ancien: number; nouveau: number }[]> {
  const lignes = lirePanier();
  if (!lignes.length) return [];
  try {
    const controle = new AbortController();
    const delai = setTimeout(() => controle.abort(), 8000);
    const res = await fetch(`${api}/api/boutique/catalogue`, { signal: controle.signal });
    clearTimeout(delai);
    if (!res.ok) return [];
    const { produits } = (await res.json()) as { produits: { slug: string; prixXAF: number | null; paliers: Palier[] }[] };
    const parSlug = new Map(produits.map((p) => [p.slug, p]));
    const changes: { nom: string; ancien: number; nouveau: number }[] = [];
    const misesAJour = lignes.map((l) => {
      const p = parSlug.get(l.slug);
      if (!p || p.prixXAF === null) return l;
      if (p.prixXAF !== l.prixXAF) changes.push({ nom: l.nom, ancien: l.prixXAF, nouveau: p.prixXAF });
      return { ...l, prixXAF: p.prixXAF, paliers: p.paliers };
    });
    ecrire(misesAJour);
    return changes;
  } catch {
    return [];
  }
}

export const totalPanier = (lignes = lirePanier()) => lignes.reduce((s, l) => s + l.prixXAF * l.quantite, 0);
export const nombreArticles = (lignes = lirePanier()) => lignes.reduce((s, l) => s + l.quantite, 0);

export function surChangement(rappel: (lignes: LignePanier[]) => void) {
  window.addEventListener(EVENEMENT, (e) => rappel((e as CustomEvent<LignePanier[]>).detail));
  window.addEventListener('storage', (e) => e.key === CLE && rappel(lirePanier()));
}

/** Le panier contient-il des articles à livrer (articles officiels, kits des pass) ? */
export const contientArticlesALivrer = (lignes = lirePanier()) => lignes.some((l) => l.aLivrer ?? (!l.nominatif || l.kitTailles.length > 0));

export const ouvrirPanier = () => window.dispatchEvent(new CustomEvent('crn:ouvrir-panier'));
