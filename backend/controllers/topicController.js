import Topic from '../models/Topic.js';
import User from '../models/User.js';

export const getAllTopics = async (req, res) => {
  try {
    const { userPath } = req.query;
    let query = {};
    
    if (userPath) {
      query.userPaths = userPath;
    }
    
    const topics = await Topic.find(query);
    res.status(200).json({ success: true, data: topics });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTopicById = async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    
    if (!topic) {
      return res.status(404).json({ success: false, message: 'Topic not found' });
    }
    
    res.status(200).json({ success: true, data: topic });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markTopicAsCompleted = async (req, res) => {
  try {
    const { topicId } = req.body;
    
    const user = await User.findById(req.user.id);
    
    // Check if topic already completed
    const alreadyCompleted = user.completedTopics.some(
      t => t.topicId === topicId
    );
    
    if (!alreadyCompleted) {
      user.completedTopics.push({
        topicId,
        completedAt: new Date()
      });
      await user.save();
    }
    
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const totalTopics = await Topic.countDocuments();
    
    res.status(200).json({
      success: true,
      data: {
        completedTopics: user.completedTopics.length,
        totalTopics,
        progressPercentage: Math.round((user.completedTopics.length / totalTopics) * 100),
        quizzes: user.quizScores
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
