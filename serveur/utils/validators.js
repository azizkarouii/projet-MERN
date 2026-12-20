const estNonVide = (chaine) => typeof chaine === 'string' && chaine.trim().length > 0;

// Vérifié AVANT le hachage : après, la longueur serait celle du hash
const estMotDePasseValide = (motDePasse) =>
  typeof motDePasse === 'string' && motDePasse.length >= 6;

export { estNonVide, estMotDePasseValide };
