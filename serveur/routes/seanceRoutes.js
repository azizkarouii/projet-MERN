import express from 'express';
import * as SeanceController from '../controllers/seanceController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/groupe/:groupeId', SeanceController.getSeancesByGroupe);
router.post('/', protect, SeanceController.createSeance);
router.put('/:id', protect, SeanceController.updateSeance);
router.delete('/:id', protect, SeanceController.deleteSeance);

export default router;
