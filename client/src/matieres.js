// Liste utilisée par les filtres et les formulaires
export const MATIERES = [
  'Développement web',
  'Bases de données',
  'Réseaux',
  'Algorithmique',
  'Mathématiques',
  'Langues'
];

// Chaque matière a sa couleur de badge (matiere-1 à matiere-6 dans index.css)
export const classeMatiere = (matiere) => `badge matiere-${MATIERES.indexOf(matiere) + 1}`;
