import { vehicules } from "./vehicules";

export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===
export const statistiques = (liste) => { total , disponibles, valeurStock};


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===
export const recherche = (liste, texte) => liste.filtrer((vehicules) => vehicules.marque === textre.toLowerCase() || vehicules.modele === texte.toLowerCase());

// === Tri (personne C, trio uniquement) ===

