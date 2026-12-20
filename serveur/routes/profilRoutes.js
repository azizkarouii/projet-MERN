import express from 'express';
import * as ProfilController from '../controllers/profilController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, ProfilController.getAllProfils);
router.get('/moi', protect, ProfilController.getMonProfil);
router.post('/', protect, ProfilController.createProfil);
router.put('/moi', protect, ProfilController.updateMonProfil);
router.delete('/moi', protect, ProfilController.deleteMonProfil);

export default router;
