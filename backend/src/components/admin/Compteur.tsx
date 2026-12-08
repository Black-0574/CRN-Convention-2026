'use client';

/*
  Compteur de caractères sous un champ de l'article (8 décembre 2026) : longueur actuelle et
  maximum conseillé (titre, chapô, référencement). Indicatif : la saisie n'est jamais bloquée.
*/
import { useField } from '@payloadcms/ui';
import React from 'react';

export const Compteur: React.FC<{ path?: string; field?: { name?: string }; max: number }> = ({ path, field, max }) => {
  const { value } = useField<string>({ path: path ?? field?.name ?? '' });
  const longueur = typeof value === 'string' ? value.trim().length : 0;
  const depasse = longueur > max;
  return (
    <p className={`crn-compteur${depasse ? ' crn-compteur--depasse' : ''}`} aria-live="polite">
      {longueur} / {max} caractères{depasse ? ' : un peu long' : ''}
    </p>
  );
};

export default Compteur;
