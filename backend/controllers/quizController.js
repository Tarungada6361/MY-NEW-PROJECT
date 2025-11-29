import Quiz from '../models/Quiz.js';
import User from '../models/User.js';

export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.status(200).json({ success: true, data: quizzes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }
    
    res.status(200).json({ success: true, data: quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const submitQuizAnswer = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }
    
    let correctCount = 0;
    const results = quiz.questions.map((question, index) => {
      const isCorrect = question.correctAnswer === answers[index];
      if (isCorrect) correctCount++;
      
      return {
        questionIndex: index,
        userAnswer: answers[index],
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation
      };
    });
    
    const score = Math.round((correctCount / quiz.questions.length) * 100);
    
    // Save quiz score to user
    const user = await User.findById(req.user.id);
    user.quizScores.push({
      quizId,
      score: correctCount,
      totalQuestions: quiz.questions.length,
      attemptedAt: new Date()
    });
    await user.save();
    
    res.status(200).json({
      success: true,
      data: {
        score,
        correctCount,
        totalQuestions: quiz.questions.length,
        results
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
