import type { CollectionBeforeValidateHook, CollectionConfig } from 'payload';

import { CELLULE_LIBREVILLE } from '../boutique/collections/dates';

/*
  Actualités et articles (outil de rédaction « site d'information », 8 décembre 2026) : onglets
  Contenu · Visuel · Publication · Référencement, statut Brouillon / Programmé / Publié avec date
  et heure de publication, signature de l'auteur, légende et crédit du visuel, champs de
  référencement, aperçu en direct. Le site ne publie que les articles « Publié » (ou programmés
  dont l'heure est passée). `actif` reste en base pour compatibilité, aligné sur le statut.

  Catégorie/icône/lien : champs ajoutés lors du passage au back-office (remplacent le mapping
  statique codé en dur dans site/src/lib/announcements.ts). Liste d'icônes alignée sur IconName
  (site/src/components/shared/Icon.astro).
*/

const minuscules = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

const jourLibreville = (d: Date) => new Date(d.getTime() + 3600_000).toISOString().slice(0, 10);

/**
 * Valeurs par défaut d'un article : adresse tirée du titre, date du jour, place en tête de liste ;
 * article programmé : date d'affichage = jour de publication ; `actif` aligné sur le statut.
 */
const completer: CollectionBeforeValidateHook = async ({ data, req, operation, originalDoc }) => {
  if (!data) return data;
  const titre = (data.titre ?? originalDoc?.titre) as string | undefined;
  if (!data.slug && !originalDoc?.slug && titre) data.slug = minuscules(titre);
  const statut = (data.statut ?? originalDoc?.statut ?? 'brouillon') as string;
  const publieLe = (data.publieLe ?? originalDoc?.publieLe) as string | undefined;
  if (statut === 'programme' && publieLe) data.date = jourLibreville(new Date(publieLe));
  if (!data.date && !originalDoc?.date) data.date = jourLibreville(new Date());
  if (operation === 'create' && (data.ordre === undefined || data.ordre === null)) {
    const premier = (await req.payload.find({ collection: 'announcements', sort: 'ordre', limit: 1, depth: 0, req })).docs[0];
    data.ordre = premier ? Number(premier.ordre) - 1 : 0;
  }
  // Publication par un membre de l'équipe sans heure indiquée : l'heure de publication est maintenant.
  if (req.user && statut === 'publie' && originalDoc?.statut !== 'publie' && !publieLe) data.publieLe = new Date().toISOString();
  data.actif = statut === 'publie';
  return data;
};

const compteur = (max: number) => ({ path: '/components/admin/Compteur#Compteur', clientProps: { max } });

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  labels: { singular: 'Article', plural: 'Actualités et articles' },
  admin: {
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'categorie', 'statut', 'publieLe', 'auteur'],
    listSearchableFields: ['titre', 'texte', 'auteur', 'categorie'],
    description: 'Articles et actualités de la page Actualités. Un article n’apparaît sur le site qu’au statut « Publié » (ou à l’heure prévue s’il est programmé).',
  },
  access: { read: () => true },
  defaultSort: 'ordre',
  hooks: { beforeValidate: [completer] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              name: 'titre',
              type: 'text',
              label: 'Titre',
              required: true,
              admin: { description: 'Informatif et précis, 70 caractères environ au plus.', components: { afterInput: [compteur(90)] } },
            },
            {
              name: 'texte',
              type: 'textarea',
              required: true,
              label: 'Chapô — résumé',
              admin: {
                rows: 3,
                description: 'Deux ou trois phrases : sous le titre de l’article, sur la carte de l’actualité et dans le partage sur les réseaux.',
                components: { afterInput: [compteur(300)] },
              },
            },
            // Article complet et visuel (demande du 11 novembre 2026, communiqué du changement de lieu du
            // 13 décembre) : une page /actualites/<adresse> est publiée dès que l'article est rempli.
            {
              name: 'article',
              type: 'textarea',
              label: 'Corps de l’article',
              admin: {
                rows: 18,
                description:
                  'Un paragraphe par bloc, séparés par une ligne vide. En début de bloc : « ## » intertitre, « ### » sous-titre, « > » citation mise en exergue, « - » à chaque ligne = liste à puces ; un bloc « [Texte](/lien) » seul = bouton. Dans le texte : **gras** et [lien](https://…). Facultatif : sans corps, la carte n’ouvre pas d’article.',
              },
            },
            { name: 'apercu', type: 'ui', admin: { components: { Field: '/components/admin/ApercuArticle#ApercuArticle' } } },
          ],
        },
        {
          label: 'Visuel',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Visuel principal',
              admin: { description: 'Photo réelle (jamais de visage généré par IA). Grande image en tête de l’article, vignette 16:9 sur la carte. Renseigner le texte alternatif du média.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'legendeImage', type: 'text', label: 'Légende (facultatif)', admin: { width: '60%', placeholder: 'Ex. Remise des kits alimentaires, samedi 5 décembre.' } },
                { name: 'creditImage', type: 'text', label: 'Crédit photo (facultatif)', admin: { width: '40%', placeholder: 'Ex. Pôle média CRN' } },
              ],
            },
            {
              // Vidéo de l'article (Décryptage, 8 décembre 2026) : le visuel devient un bouton de
              // lecture qui ouvre la plateforme ; rien n'est chargé depuis celle-ci (NF-CNV-001).
              name: 'lienVideo',
              type: 'text',
              label: 'Lien de la vidéo (facultatif)',
              admin: {
                placeholder: 'https://youtu.be/…',
                description: 'Lien YouTube, Facebook… Le visuel principal devient cliquable, avec un bouton de lecture, et ouvre la vidéo dans un nouvel onglet.',
              },
              validate: (v: unknown) => !v || /^https:\/\/\S+$/.test(String(v)) || 'Adresse complète commençant par https:// attendue.',
            },
          ],
        },
        {
          label: 'Référencement',
          description: 'Ce qui s’affiche dans les résultats des moteurs de recherche et lors d’un partage. Vides : titre et chapô de l’article.',
          fields: [
            { name: 'seoTitre', type: 'text', label: 'Titre pour les moteurs de recherche', admin: { components: { afterInput: [compteur(60)] } } },
            { name: 'seoDescription', type: 'textarea', label: 'Description pour les moteurs de recherche', admin: { rows: 3, components: { afterInput: [compteur(160)] } } },
            { name: 'apercuRecherche', type: 'ui', admin: { components: { Field: '/components/admin/ApercuArticle#ApercuRecherche' } } },
          ],
        },
      ],
    },
    // Publication (barre latérale).
    {
      name: 'statut',
      type: 'select',
      label: 'Statut',
      required: true,
      defaultValue: 'brouillon',
      options: [
        { label: 'Brouillon', value: 'brouillon' },
        { label: 'Programmé', value: 'programme' },
        { label: 'Publié', value: 'publie' },
      ],
      admin: { position: 'sidebar', description: 'Brouillon : invisible sur le site. Programmé : publié automatiquement à la date et à l’heure indiquées.' },
    },
    {
      name: 'publieLe',
      type: 'date',
      label: 'Date et heure de publication',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMM yyyy, HH:mm', timeIntervals: 15 },
        description: 'Heure de Libreville. Obligatoire pour un article programmé.',
        components: CELLULE_LIBREVILLE,
      },
      validate: (valeur: unknown, { siblingData }: { siblingData: { statut?: string } }) =>
        siblingData?.statut === 'programme' && !valeur ? 'Indiquez la date et l’heure de publication de l’article programmé.' : true,
    },
    { name: 'auteur', type: 'text', label: 'Auteur', admin: { position: 'sidebar', placeholder: 'Ex. Nayah Darcy ESSANGA' } },
    { name: 'fonctionAuteur', type: 'text', label: 'Fonction de l’auteur', admin: { position: 'sidebar', placeholder: 'Ex. journaliste — Pôle média de la Convention CRN 2026' } },
    { name: 'categorie', type: 'text', label: 'Rubrique', required: true, admin: { position: 'sidebar', description: 'Ex. Action sociale, Cultes, Plénières, Communiqué.' } },
    {
      name: 'icone',
      type: 'select',
      label: 'Icône de la rubrique',
      required: true,
      defaultValue: 'newspaper',
      options: [
        { label: 'Couronne', value: 'crown' },
        { label: 'Flamme', value: 'flame' },
        { label: 'Bâtiment', value: 'building' },
        { label: 'Calendrier', value: 'calendar' },
        { label: 'Personnes', value: 'people' },
        { label: 'Livre', value: 'book' },
        { label: 'Musique', value: 'music' },
        { label: 'Horloge', value: 'clock' },
        { label: 'Repère', value: 'pin' },
        { label: 'Lecture', value: 'play' },
        { label: 'Billet', value: 'ticket' },
        { label: 'Appareil photo', value: 'camera' },
        { label: 'Journal', value: 'newspaper' },
        { label: 'Cœur', value: 'heart' },
        { label: 'Wifi', value: 'wifi' },
        { label: 'Courrier', value: 'mail' },
        { label: 'Téléphone', value: 'phone' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'aLaUne', type: 'checkbox', label: 'À la une', defaultValue: false, admin: { position: 'sidebar', description: 'Affiché en grand en tête de la page Actualités (le plus récent « à la une » l’emporte).' } },
    {
      name: 'slug',
      type: 'text',
      label: 'Adresse de l’article',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Tirée du titre si vide. Ex. changement-lieu-13-decembre → /actualites/changement-lieu-13-decembre.' },
    },
    { name: 'date', type: 'date', required: true, label: 'Date affichée', admin: { position: 'sidebar', description: 'Automatique : jour de publication.', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } } },
    { name: 'ordre', type: 'number', required: true, label: 'Ordre', admin: { position: 'sidebar', description: 'Automatique : un nouvel article se place en tête. Plus petit = plus haut.' } },
    { name: 'lienHref', type: 'text', label: 'Lien sans article (URL)', admin: { position: 'sidebar', description: 'Seulement pour une actualité sans corps : ex. /billetterie.' } },
    { name: 'lienLabel', type: 'text', label: 'Libellé de ce lien', admin: { position: 'sidebar' } },
    { name: 'actif', type: 'checkbox', defaultValue: true, admin: { hidden: true } },
  ],
};
