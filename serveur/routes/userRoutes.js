import express from 'express';
import * as UserController from '../controllers/userController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Publiques
router.post('/register', UserController.registerUser);
router.post('/login', UserController.loginUser);

// Connecté
router.put('/update-password', protect, UserController.updatePassword);

// Admin
router.get('/', protect, adminOnly, UserController.getAllUsers);
router.put('/:id/role', protect, adminOnly, UserController.promoteUserToAdmin);
router.delete('/:id', protect, adminOnly, UserController.deleteUser);

export default router;
