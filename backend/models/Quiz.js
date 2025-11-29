import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  title: String,
  topicId: String,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number,
      explanation: String
    }
  ],
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Quiz', quizSchema);
