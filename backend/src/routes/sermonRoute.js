import express from "express";
import {
  createSermon,
  getSermons,
  getSermonById,
  updateSermon,
  deleteSermon,
} from "../controllers/sermonController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/sermons
// @desc    Get all sermons
// @access  Public
router.get("/", getSermons);

// @route   POST /api/sermons
// @desc    Create new sermon
// @access  Private/Admin
router.post("/", protect, adminOnly, createSermon);

// @route   GET /api/sermons/:id
// @desc    Get single sermon
// @access  Public
router.get("/:id", getSermonById);

// @route   PUT /api/sermons/:id
// @desc    Update sermon
// @access  Private/Admin
router.put("/:id", protect, adminOnly, updateSermon);

// @route   DELETE /api/sermons/:id
// @desc    Delete sermon
// @access  Private/Admin
router.delete("/:id", protect, adminOnly, deleteSermon);

export default router;