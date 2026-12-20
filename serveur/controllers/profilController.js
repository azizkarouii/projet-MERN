import Profil from '../models/profilModel.js';
import envoyerErreur from '../utils/erreurs.js';

// GET /api/profils : tous les profils, pour trouver qui peut aider
const getAllProfils = async (req, res) => {
  try {
    const profils = await Profil.find().populate('user', 'name email');
    res.status(200).json(profils);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// GET /api/profils/moi
const getMonProfil = async (req, res) => {
  try {
    const profil = await Profil.findOne({ user: req.user._id }).populate('user', 'name email');
    if (!profil) {
      return res.status(404).json({ message: 'Profil non encore créé' });
    }
    res.status(200).json(profil);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/profils
const createProfil = async (req, res) => {
  try {
    const { filiere, niveau, matieresFortes, bio } = req.body;

    const existe = await Profil.findOne({ user: req.user._id });
    if (existe) {
      return res.status(409).json({ message: 'Vous avez déjà un profil' });
    }

    const profil = await Profil.create({
      user: req.user._id,
      filiere,
      niveau,
      matieresFortes,
      bio
    });
    res.status(201).json(profil);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/profils/moi
const updateMonProfil = async (req, res) => {
  try {
    const { filiere, niveau, matieresFortes, bio } = req.body;

    const profil = await Profil.findOne({ user: req.user._id });
    if (!profil) {
      return res.status(404).json({ message: 'Profil non encore créé' });
    }

    profil.filiere = filiere;
    profil.niveau = niveau;
    profil.matieresFortes = matieresFortes;
    profil.bio = bio;
    await profil.save(); // save() relance les validations du schéma

    res.status(200).json(profil);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// DELETE /api/profils/moi
const deleteMonProfil = async (req, res) => {
  try {
    const profil = await Profil.findOne({ user: req.user._id });
    if (!profil) {
      return res.status(404).json({ message: 'Profil non encore créé' });
    }
    await Profil.findByIdAndDelete(profil._id);
    res.status(200).json({ message: 'Profil supprimé avec succès' });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

export { getAllProfils, getMonProfil, createProfil, updateMonProfil, deleteMonProfil };
