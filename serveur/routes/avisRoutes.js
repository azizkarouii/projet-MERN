import express from 'express';
import * as AvisController from '../controllers/avisController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/groupe/:groupeId', AvisController.getAvisByGroupe);
router.post('/', protect, AvisController.createAvis);
router.put('/:id', protect, AvisController.updateAvis);
router.delete('/:id', protect, AvisController.deleteAvis);

export default router;
