import Seance from '../models/seanceModel.js';
import Groupe from '../models/groupeModel.js';
import envoyerErreur from '../utils/erreurs.js';
import { peutGerer } from '../utils/permissions.js';

// GET /api/seances/groupe/:groupeId (public), de la plus proche à la plus lointaine
const getSeancesByGroupe = async (req, res) => {
  try {
    const seances = await Seance.find({ groupe: req.params.groupeId }).sort({ date: 1 });
    res.status(200).json(seances);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/seances (créateur du groupe ou admin)
const createSeance = async (req, res) => {
  try {
    const { groupeId, chapitre, date, salle } = req.body;

    const groupe = await Groupe.findById(groupeId);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (!peutGerer(groupe, req.user)) {
      return res.status(403).json({ message: 'Seul le créateur ou un admin peut planifier une séance' });
    }

    const seance = await Seance.create({ groupe: groupe._id, chapitre, date, salle });
    res.status(201).json(seance);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/seances/:id (créateur du groupe ou admin)
const updateSeance = async (req, res) => {
  try {
    const { chapitre, date, salle } = req.body;

    // populate charge le groupe complet, nécessaire pour connaître son créateur
    const seance = await Seance.findById(req.params.id).populate('groupe');
    if (!seance) {
      return res.status(404).json({ message: 'Séance non trouvée' });
    }
    if (!peutGerer(seance.groupe, req.user)) {
      return res.status(403).json({ message: 'Seul le créateur ou un admin peut modifier cette séance' });
    }

    seance.chapitre = chapitre;
    seance.date = date;
    seance.salle = salle;
    await seance.save();

    res.status(200).json(seance);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// DELETE /api/seances/:id (créateur du groupe ou admin)
const deleteSeance = async (req, res) => {
  try {
    const seance = await Seance.findById(req.params.id).populate('groupe');
    if (!seance) {
      return res.status(404).json({ message: 'Séance non trouvée' });
    }
    if (!peutGerer(seance.groupe, req.user)) {
      return res.status(403).json({ message: 'Seul le créateur ou un admin peut supprimer cette séance' });
    }

    await Seance.findByIdAndDelete(seance._id);
    res.status(200).json({ message: 'Séance supprimée avec succès', id: seance._id });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

export { getSeancesByGroupe, createSeance, updateSeance, deleteSeance };
