import express from "express";
import {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/announcements
// @desc    Get all announcements
// @access  Public
router.get("/", getAnnouncements);

// @route   POST /api/announcements
// @desc    Create new announcement
// @access  Private/Admin
router.post("/", protect, adminOnly, createAnnouncement);

// @route   GET /api/announcements/:id
// @desc    Get single announcement
// @access  Public
router.get("/:id", getAnnouncementById);

// @route   PUT /api/announcements/:id
// @desc    Update announcement
// @access  Private/Admin
router.put("/:id", protect, adminOnly, updateAnnouncement);

// @route   DELETE /api/announcements/:id
// @desc    Delete announcement
// @access  Private/Admin
router.delete("/:id", protect, adminOnly, deleteAnnouncement);

export default router;