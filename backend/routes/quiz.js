import express from 'express';
import {
  getAllQuizzes,
  getQuizById,
  submitQuizAnswer
} from '../controllers/quizController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/submit', protect, submitQuizAnswer);

export default router;
