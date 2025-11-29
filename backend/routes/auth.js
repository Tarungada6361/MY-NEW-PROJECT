import express from 'express';
import {
  register,
  login,
  getCurrentUser,
  updateUserPath
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getCurrentUser);
router.put('/update-path', protect, updateUserPath);

export default router;
