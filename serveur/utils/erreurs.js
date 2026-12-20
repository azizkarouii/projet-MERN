// Appelée dans tous les catch : choisit le code HTTP selon le type d'erreur
const envoyerErreur = (res, err) => {
  // Une règle du schéma Mongoose n'est pas respectée
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join('. ') });
  }
  // L'identifiant reçu n'a pas le format d'un ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur' });
};

export default envoyerErreur;
