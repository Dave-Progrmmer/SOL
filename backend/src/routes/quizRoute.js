import express from "express";
import {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  submitQuizAnswers,
  updateQuiz,
  deleteQuiz,
} from "../controllers/quizContoller.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/quizzes
// @desc    Get all quizzes
// @access  Public
router.get("/", getAllQuizzes);

// @route   POST /api/quizzes
// @desc    Create new quiz
// @access  Private/Admin
router.post("/", protect, adminOnly, createQuiz);

// @route   GET /api/quizzes/:id
// @desc    Get single quiz
// @access  Public
router.get("/:id", getQuizById);

// @route   POST /api/quizzes/:id/submit
// @desc    Submit quiz answer
// @access  Public
router.post("/:id/submit", submitQuizAnswers);

// @route   PUT /api/quizzes/:id
// @desc    Update quiz
// @access  Private/Admin
router.put("/:id", protect, adminOnly, updateQuiz);

// @route   DELETE /api/quizzes/:id
// @desc    Delete quiz
// @access  Private/Admin
router.delete("/:id", protect, adminOnly, deleteQuiz);

export default router;