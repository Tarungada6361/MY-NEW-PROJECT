import express from 'express';
import {
  getAllTopics,
  getTopicById,
  markTopicAsCompleted,
  getUserProgress
} from '../controllers/topicController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllTopics);
router.get('/:id', getTopicById);
router.post('/complete', protect, markTopicAsCompleted);
router.get('/user/progress', protect, getUserProgress);

export default router;
