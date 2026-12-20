import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// 1. Sentinelle : laisse passer seulement si le jeton JWT est valide
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }

  try {
    // "Bearer xxxxx" -> on garde la partie après l'espace
    const token = authHeader.split(' ')[1];

    // Vérifie la signature et la date d'expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // On relit l'utilisateur en base : son rôle est donc toujours à jour
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable' });
    }

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Votre session a expiré, veuillez vous reconnecter' });
    }
    res.status(401).json({ message: 'Non autorisé, token invalide' });
  }
};

// 2. Contrôle du rôle : toujours placé après protect, qui remplit req.user
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  res.status(403).json({ message: 'Accès refusé : droits administrateur requis' });
};

export { protect, adminOnly };
