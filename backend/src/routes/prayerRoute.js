import express from "express";
import {
  createPrayer,
  getPrayers,
  getPrayerById,
  markPrayerAnswered,
  deletePrayer,
  getMyPrayers,
} from "../controllers/prayerController.js";
import { protect, adminOnly, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/prayers/my-prayers
// @desc    Get user's own prayers
// @access  Private
router.get("/my-prayers", protect, getMyPrayers);

// @route   GET /api/prayers
// @desc    Get all prayer requests
// @access  Private/Admin
router.get("/", protect, adminOnly, getPrayers);

// @route   POST /api/prayers
// @desc    Create new prayer request
// @access  Public (with optional auth)
router.post("/", optionalAuth, createPrayer);

// @route   GET /api/prayers/:id
// @desc    Get single prayer request
// @access  Private
router.get("/:id", protect, getPrayerById);

// @route   PUT /api/prayers/:id/answer
// @desc    Mark prayer as answered
// @access  Private/Admin
router.put("/:id/answer", protect, adminOnly, markPrayerAnswered);

// @route   DELETE /api/prayers/:id
// @desc    Delete prayer request
// @access  Private/Admin
router.delete("/:id", protect, adminOnly, deletePrayer);

export default router;