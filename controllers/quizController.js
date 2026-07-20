const Quiz = require("../models/quiz");

// GET all quizzes
exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// CREATE quiz
exports.createQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    const savedQuiz = await quiz.save();

    res.status(201).json(savedQuiz);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};