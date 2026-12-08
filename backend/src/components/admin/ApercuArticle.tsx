'use client';

/*
  Aperçus de l'outil de rédaction (8 décembre 2026) :
  - ApercuArticle : rendu de l'article en direct pendant la saisie (rubrique, titre, chapô,
    signature, date, temps de lecture, corps), aux couleurs et typographies du site ;
  - ApercuRecherche : résultat de moteur de recherche (titre et description de référencement,
    sinon titre et chapô) avec l'adresse de la page.
  Lecture seule : rien n'est enregistré par ces aperçus.
*/
import { useFormFields } from '@payloadcms/ui';
import React from 'react';

import { blocs, morceaux, tempsLecture } from '../../lib/article';

const SITE = 'https://www.crn-convention2026.events';

const texteDe = (v: unknown) => (typeof v === 'string' ? v : '');

function Riche({ texte }: { texte: string }) {
  return (
    <>
      {morceaux(texte).map((m, i) =>
        m.type === 'gras' ? (
          <strong key={i}>{m.texte}</strong>
        ) : m.type === 'lien' ? (
          <a key={i} href={m.lien} target="_blank" rel="noopener noreferrer">
            {m.texte}
          </a>
        ) : (
          <React.Fragment key={i}>{m.texte}</React.Fragment>
        ),
      )}
    </>
  );
}

const dateFr = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Libreville' });

export const ApercuArticle: React.FC = () => {
  const champs = useFormFields(([f]) => ({
    titre: texteDe(f.titre?.value),
    chapo: texteDe(f.texte?.value),
    article: texteDe(f.article?.value),
    auteur: texteDe(f.auteur?.value),
    fonction: texteDe(f.fonctionAuteur?.value),
    rubrique: texteDe(f.categorie?.value),
    publieLe: texteDe(f.publieLe?.value),
    legende: texteDe(f.legendeImage?.value),
    credit: texteDe(f.creditImage?.value),
  }));
  const minutes = tempsLecture(champs.chapo, champs.article);
  return (
    <section className="crn-apercu" aria-label="Aperçu de l’article">
      <p className="crn-apercu__etiquette">Aperçu (tel qu’il apparaîtra sur le site, hors visuel)</p>
      <article className="crn-apercu__page">
        {champs.rubrique && <p className="crn-apercu__rubrique">{champs.rubrique}</p>}
        <h1>{champs.titre || 'Titre de l’article'}</h1>
        {champs.chapo && <p className="crn-apercu__chapo">{champs.chapo}</p>}
        <p className="crn-apercu__signature">
          {champs.auteur && (
            <>
              Par <strong>{champs.auteur}</strong>
              {champs.fonction && `, ${champs.fonction}`}
              <br />
            </>
          )}
          {champs.publieLe ? dateFr.format(new Date(champs.publieLe)) : 'Date de publication à venir'} · {minutes} min de lecture
        </p>
        {(champs.legende || champs.credit) && (
          <p className="crn-apercu__legende">
            Visuel : {champs.legende}
            {champs.credit && ` — Photo : ${champs.credit}`}
          </p>
        )}
        <div className="crn-apercu__corps">
          {blocs(champs.article).map((b, i) => {
            switch (b.type) {
              case 'intertitre':
                return <h2 key={i}>{b.texte}</h2>;
              case 'sous-titre':
                return <h3 key={i}>{b.texte}</h3>;
              case 'citation':
                return (
                  <blockquote key={i}>
                    <Riche texte={b.texte} />
                  </blockquote>
                );
              case 'liste':
                return (
                  <ul key={i}>
                    {b.elements.map((e, j) => (
                      <li key={j}>
                        <Riche texte={e} />
                      </li>
                    ))}
                  </ul>
                );
              case 'bouton':
                return (
                  <p key={i}>
                    <span className="crn-apercu__bouton">{b.texte}</span>
                  </p>
                );
              default:
                return (
                  <p key={i}>
                    <Riche texte={b.texte} />
                  </p>
                );
            }
          })}
          {!champs.article && <p className="crn-apercu__vide">Le corps de l’article apparaîtra ici pendant la saisie.</p>}
        </div>
      </article>
    </section>
  );
};

export const ApercuRecherche: React.FC = () => {
  const champs = useFormFields(([f]) => ({
    titre: texteDe(f.seoTitre?.value) || texteDe(f.titre?.value),
    description: texteDe(f.seoDescription?.value) || texteDe(f.texte?.value),
    slug: texteDe(f.slug?.value),
  }));
  const coupe = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);
  return (
    <section className="crn-apercu-recherche" aria-label="Aperçu dans un moteur de recherche">
      <p className="crn-apercu__etiquette">Aperçu dans un moteur de recherche</p>
      <div className="crn-apercu-recherche__resultat">
        <p className="crn-apercu-recherche__adresse">{`${SITE}/actualites/${champs.slug || '…'}`}</p>
        <p className="crn-apercu-recherche__titre">{coupe(`${champs.titre || 'Titre de l’article'} · Convention CRN 2026`, 65)}</p>
        <p className="crn-apercu-recherche__description">{coupe(champs.description || 'Description de l’article.', 160)}</p>
      </div>
    </section>
  );
};

export default ApercuArticle;
