import Avis from '../models/avisModel.js';
import Groupe from '../models/groupeModel.js';
import envoyerErreur from '../utils/erreurs.js';
import { memeId, estMembre } from '../utils/permissions.js';

// GET /api/avis/groupe/:groupeId (public)
const getAvisByGroupe = async (req, res) => {
  try {
    const avis = await Avis.find({ groupe: req.params.groupeId }).populate('user', 'name');
    res.status(200).json(avis);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// POST /api/avis (membre du groupe, sauf son créateur)
const createAvis = async (req, res) => {
  try {
    const { groupeId, note, commentaire } = req.body;

    const groupe = await Groupe.findById(groupeId);
    if (!groupe) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }
    if (!estMembre(groupe, req.user)) {
      return res.status(403).json({ message: 'Rejoignez le groupe pour donner votre avis' });
    }
    if (memeId(groupe.createur, req.user._id)) {
      return res.status(403).json({ message: 'Vous ne pouvez pas noter votre propre groupe' });
    }

    const existe = await Avis.findOne({ groupe: groupe._id, user: req.user._id });
    if (existe) {
      return res.status(409).json({ message: 'Vous avez déjà donné votre avis sur ce groupe' });
    }

    const avis = await Avis.create({
      groupe: groupe._id,
      user: req.user._id,
      note,
      commentaire
    });
    res.status(201).json(avis);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// PUT /api/avis/:id (auteur de l'avis uniquement)
const updateAvis = async (req, res) => {
  try {
    const { note, commentaire } = req.body;

    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }
    if (!memeId(avis.user, req.user._id)) {
      return res.status(403).json({ message: "Seul l'auteur peut modifier cet avis" });
    }

    avis.note = note;
    avis.commentaire = commentaire;
    await avis.save();

    res.status(200).json(avis);
  } catch (err) {
    envoyerErreur(res, err);
  }
};

// DELETE /api/avis/:id (auteur de l'avis ou admin)
const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findById(req.params.id);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }
    if (req.user.role !== 'admin' && !memeId(avis.user, req.user._id)) {
      return res.status(403).json({ message: "Seul l'auteur ou un admin peut supprimer cet avis" });
    }

    await Avis.findByIdAndDelete(avis._id);
    res.status(200).json({ message: 'Avis supprimé avec succès', id: avis._id });
  } catch (err) {
    envoyerErreur(res, err);
  }
};

export { getAvisByGroupe, createAvis, updateAvis, deleteAvis };
