import express from 'express';
import * as GroupeController from '../controllers/groupeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// "/mes-groupes" doit être avant "/:id", sinon Express lirait "mes-groupes" comme un id
router.get('/', GroupeController.getAllGroupes);
router.get('/mes-groupes', protect, GroupeController.getMesGroupes);
router.get('/:id', GroupeController.getGroupeById);

router.post('/', protect, GroupeController.createGroupe);
router.put('/:id', protect, GroupeController.updateGroupe);
router.delete('/:id', protect, GroupeController.deleteGroupe);

// Relation N:N
router.post('/:id/rejoindre', protect, GroupeController.rejoindreGroupe);
router.post('/:id/quitter', protect, GroupeController.quitterGroupe);

export default router;
