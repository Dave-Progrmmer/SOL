import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/events
router.get("/", getEvents);

// @route   POST /api/events
router.post("/", protect, createEvent);

// @route   GET /api/events/:id
router.get("/:id", getEventById);

// @route   PUT /api/events/:id
router.put("/:id", protect, updateEvent);

// @route   DELETE /api/events/:id
router.delete("/:id", protect, deleteEvent);

export default router;
