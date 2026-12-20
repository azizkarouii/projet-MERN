import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import Profil from '../models/profilModel.js';
import Groupe from '../models/groupeModel.js';
import Avis from '../models/avisModel.js';
import envoyerErreur from '../utils/erreurs.js';
import { estNonVide, estMotDePasseValide } from '../utils/validators.js';
import { memeId } from '../utils/permissions.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

const hacher = async (motDePasse) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(motDePasse, salt);
};

// POST /api/users/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!estNonVide(name) || !estNonVide(email)) {
      return res.status(400).json({ message: 'Nom et email requis' });
    }
    if (!estMotDePasseValide(password)) {
      return res.status(400).json({ message: 'Le mot de passe doit comporter au moins 6 caractères' });
    }

    const userExists = await User.findOne({ email: email.trim().toLowerCase() });
    if (userExists) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    // Le rôle n'est pas lu dans req.body : personne ne peut s'inscrire comme admin
    const user = await User.create({ name, email, password: await hacher(password) });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!estNonVide(email) || !estNonVide(password)) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    // Même message dans les deux cas : on ne révèle pas si l'email existe
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/users/update-password (connecté)
const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!estNonVide(oldPassword) || !estMotDePasseValide(newPassword)) {
      return res.status(400).json({
        message: 'Ancien mot de passe requis et nouveau mot de passe de 6 caractères minimum'
      });
    }

    // req.user ne contient pas le mot de passe : on recharge l'utilisateur complet
    const user = await User.findById(req.user._id);

    if (!(await bcrypt.compare(oldPassword, user.password))) {
      return res.status(400).json({ message: 'Ancien mot de passe incorrect' });
    }

    user.password = await hacher(newPassword);
    await user.save();

    res.status(200).json({ message: 'Mot de passe mis à jour avec succès' });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// GET /api/users (admin)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/users/:id/role (admin)
const promoteUserToAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    user.role = 'admin';
    await user.save();

    res.status(200).json(user);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// DELETE /api/users/:id (admin)
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (memeId(id, req.user._id)) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const groupeCree = await Groupe.findOne({ createur: id });
    if (groupeCree) {
      return res.status(400).json({
        message: "Cet utilisateur a créé un groupe : supprimez d'abord le groupe"
      });
    }

    // On le retire des groupes qu'il avait rejoints
    const groupes = await Groupe.find({ membres: id });
    for (const groupe of groupes) {
      groupe.membres = groupe.membres.filter((membre) => !memeId(membre, id));
      await groupe.save();
    }

    // Puis on supprime les données qui dépendent de lui
    await Profil.deleteMany({ user: id });
    await Avis.deleteMany({ user: id });
    await User.findByIdAndDelete(id);

    res.status(200).json({ message: 'Utilisateur supprimé avec succès', id });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

export { registerUser, loginUser, updatePassword, getAllUsers, promoteUserToAdmin, deleteUser };
