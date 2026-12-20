import Groupe from '../models/groupeModel.js';
import Seance from '../models/seanceModel.js';
import Avis from '../models/avisModel.js';
import envoyerErreur from '../utils/erreurs.js';
import { memeId, estMembre, peutGerer } from '../utils/permissions.js';

// GET /api/groupes (public)
const getAllGroupes = async (req, res) => {
  try {
    const groupes = await Groupe.find()
      .populate('createur', 'name')
      .populate('membres', 'name');
    res.status(200).json(groupes);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// GET /api/groupes/mes-groupes : groupes dont le tableau membres contient mon id
const getMesGroupes = async (req, res) => {
  try {
    const groupes = await Groupe.find({ membres: req.user._id })
      .populate('createur', 'name')
      .populate('membres', 'name');
    res.status(200).json(groupes);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// GET /api/groupes/:id (public)
const getGroupeById = async (req, res) => {
  try {
    const groupe = await Groupe.findById(req.params.id)
      .populate('createur', 'name')
      .populate('membres', 'name');
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    res.status(200).json(groupe);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/groupes (connecté)
const createGroupe = async (req, res) => {
  try {
    const { nom, matiere, description, places } = req.body;

    const groupe = await Groupe.create({
      nom,
      matiere,
      description,
      places,
      createur: req.user._id, // vient du token, pas de req.body
      membres: [req.user._id] // le créateur est le premier membre
    });
    res.status(201).json(groupe);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/groupes/:id (créateur ou admin)
const updateGroupe = async (req, res) => {
  try {
    const { nom, matiere, description, places } = req.body;

    const groupe = await Groupe.findById(req.params.id);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (!peutGerer(groupe, req.user)) {
      return res.status(403).json({ message: 'Seul le créateur ou un admin peut modifier ce groupe' });
    }
    if (places < groupe.membres.length) {
      return res.status(400).json({
        message: `Le groupe compte déjà ${groupe.membres.length} membres`
      });
    }

    groupe.nom = nom;
    groupe.matiere = matiere;
    groupe.description = description;
    groupe.places = places;
    await groupe.save();

    res.status(200).json(groupe);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// DELETE /api/groupes/:id (créateur ou admin)
const deleteGroupe = async (req, res) => {
  try {
    const groupe = await Groupe.findById(req.params.id);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (!peutGerer(groupe, req.user)) {
      return res.status(403).json({ message: 'Seul le créateur ou un admin peut supprimer ce groupe' });
    }

    // Les séances et les avis n'ont plus de sens sans leur groupe
    await Seance.deleteMany({ groupe: groupe._id });
    await Avis.deleteMany({ groupe: groupe._id });
    await Groupe.findByIdAndDelete(groupe._id);

    res.status(200).json({ message: 'Groupe supprimé avec succès', id: groupe._id });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/groupes/:id/rejoindre (connecté)
const rejoindreGroupe = async (req, res) => {
  try {
    const groupe = await Groupe.findById(req.params.id);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (estMembre(groupe, req.user)) {
      return res.status(409).json({ message: 'Vous êtes déjà membre de ce groupe' });
    }
    if (groupe.membres.length >= groupe.places) {
      return res.status(400).json({ message: 'Ce groupe est complet' });
    }

    groupe.membres.push(req.user._id);
    await groupe.save();

    res.status(200).json({ message: 'Vous avez rejoint le groupe' });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/groupes/:id/quitter (connecté)
const quitterGroupe = async (req, res) => {
  try {
    const groupe = await Groupe.findById(req.params.id);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (memeId(groupe.createur, req.user._id)) {
      return res.status(400).json({ message: 'Le créateur ne peut pas quitter son propre groupe' });
    }
    if (!estMembre(groupe, req.user)) {
      return res.status(400).json({ message: "Vous n'êtes pas membre de ce groupe" });
    }

    // On garde tous les membres sauf moi
    groupe.membres = groupe.membres.filter((id) => !memeId(id, req.user._id));
    await groupe.save();

    res.status(200).json({ message: 'Vous avez quitté le groupe' });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

export {
  getAllGroupes,
  getMesGroupes,
  getGroupeById,
  createGroupe,
  updateGroupe,
  deleteGroupe,
  rejoindreGroupe,
  quitterGroupe
};
