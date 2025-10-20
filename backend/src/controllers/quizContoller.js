import Quiz from "../models/Quiz.js";

// @desc    Create new quiz
// @route   POST /api/quizzes
// @access  Private (Admin)
export const createQuiz = async (req, res) => {
  try {
    const { question, options, correctIndex, explanation, tags } = req.body;

    if (!question || !options || options.length < 2 || correctIndex === undefined) {
      return res.status(400).json({ 
        message: "Question, at least 2 options, and correct answer index are required" 
      });
    }

    if (correctIndex < 0 || correctIndex >= options.length) {
      return res.status(400).json({ message: "Invalid correct answer index" });
    }

    const quiz = await Quiz.create({
      question,
      options,
      correctIndex,
      explanation,
      tags: tags || [],
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error("Create quiz error:", error);
    res.status(500).json({ 
      message: "Failed to create quiz", 
      error: error.message 
    });
  }
};

// @desc    Get all quizzes
// @route   GET /api/quizzes
// @access  Public
export const getAllQuizzes = async (req, res) => {
  try {
    const { tags } = req.query;
    
    const filter = {};
    if (tags) {
      const tagArray = tags.split(",").map(tag => tag.trim());
      filter.tags = { $in: tagArray };
    }

    // Don't send correctIndex to client for security
    const quizzes = await Quiz.find(filter)
      .select("-correctIndex -explanation")
      .sort({ createdAt: -1 });
    
    res.status(200).json(quizzes);
  } catch (error) {
    console.error("Get quizzes error:", error);
    res.status(500).json({ 
      message: "Failed to fetch quizzes", 
      error: error.message 
    });
  }
};

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Public
export const getQuizById = async (req, res) => {
  try {
    // Don't send correctIndex to client for security
    const quiz = await Quiz.findById(req.params.id)
      .select("-correctIndex -explanation");

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.status(200).json(quiz);
  } catch (error) {
    console.error("Get quiz error:", error);
    res.status(500).json({ 
      message: "Failed to fetch quiz", 
      error: error.message 
    });
  }
};

// @desc    Submit quiz answers
// @route   POST /api/quizzes/:id/submit
// @access  Public
export const submitQuizAnswers = async (req, res) => {
  try {
    const { selectedIndex } = req.body;

    if (selectedIndex === undefined) {
      return res.status(400).json({ message: "Please provide selected answer index" });
    }

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const isCorrect = selectedIndex === quiz.correctIndex;

    res.status(200).json({
      isCorrect,
      correctIndex: quiz.correctIndex,
      explanation: quiz.explanation,
      correctAnswer: quiz.options[quiz.correctIndex],
    });
  } catch (error) {
    console.error("Submit quiz error:", error);
    res.status(500).json({ 
      message: "Failed to submit quiz", 
      error: error.message 
    });
  }
};

// @desc    Update quiz
// @route   PUT /api/quizzes/:id
// @access  Private (Admin)
export const updateQuiz = async (req, res) => {
  try {
    const { question, options, correctIndex, explanation, tags } = req.body;

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    if (options && correctIndex !== undefined) {
      if (correctIndex < 0 || correctIndex >= options.length) {
        return res.status(400).json({ message: "Invalid correct answer index" });
      }
    }

    quiz.question = question || quiz.question;
    quiz.options = options || quiz.options;
    quiz.correctIndex = correctIndex !== undefined ? correctIndex : quiz.correctIndex;
    quiz.explanation = explanation || quiz.explanation;
    quiz.tags = tags || quiz.tags;

    const updatedQuiz = await quiz.save();

    res.status(200).json(updatedQuiz);
  } catch (error) {
    console.error("Update quiz error:", error);
    res.status(500).json({ 
      message: "Failed to update quiz", 
      error: error.message 
    });
  }
};

// @desc    Delete quiz
// @route   DELETE /api/quizzes/:id
// @access  Private (Admin)
export const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    await quiz.deleteOne();
    res.status(200).json({ message: "Quiz deleted successfully" });
  } catch (error) {
    console.error("Delete quiz error:", error);
    res.status(500).json({ 
      message: "Failed to delete quiz", 
      error: error.message 
    });
  }
};