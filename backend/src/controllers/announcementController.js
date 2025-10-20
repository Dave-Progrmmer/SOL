import Announcement from "../models/Announcement.js";

// @desc    Create new announcement
// @route   POST /api/announcements
// @access  Private (Admin)
export const createAnnouncement = async (req, res) => {
  try {
    const { title, content, date, priority, expiresAt } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const announcement = await Announcement.create({
      title,
      content,
      date: date || Date.now(),
      priority: priority || "medium",
      expiresAt,
      createdBy: req.user._id,
    });

    const populatedAnnouncement = await Announcement.findById(announcement._id)
      .populate("createdBy", "name email");

    res.status(201).json(populatedAnnouncement);
  } catch (error) {
    console.error("Create announcement error:", error);
    res.status(500).json({ 
      message: "Failed to create announcement", 
      error: error.message 
    });
  }
};

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
export const getAnnouncements = async (req, res) => {
  try {
    const { priority, isActive } = req.query;
    
    const filter = {};
    if (priority) filter.priority = priority;
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const announcements = await Announcement.find(filter)
      .populate("createdBy", "name email")
      .sort({ date: -1 });
    
    res.status(200).json(announcements);
  } catch (error) {
    console.error("Get announcements error:", error);
    res.status(500).json({ 
      message: "Failed to fetch announcements", 
      error: error.message 
    });
  }
};

// @desc    Get single announcement
// @route   GET /api/announcements/:id
// @access  Public
export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.status(200).json(announcement);
  } catch (error) {
    console.error("Get announcement error:", error);
    res.status(500).json({ 
      message: "Failed to fetch announcement", 
      error: error.message 
    });
  }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Private (Admin)
export const updateAnnouncement = async (req, res) => {
  try {
    const { title, content, priority, isActive, expiresAt } = req.body;

    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    announcement.title = title || announcement.title;
    announcement.content = content || announcement.content;
    announcement.priority = priority || announcement.priority;
    if (isActive !== undefined) announcement.isActive = isActive;
    if (expiresAt) announcement.expiresAt = expiresAt;

    const updatedAnnouncement = await announcement.save();
    await updatedAnnouncement.populate("createdBy", "name email");

    res.status(200).json(updatedAnnouncement);
  } catch (error) {
    console.error("Update announcement error:", error);
    res.status(500).json({ 
      message: "Failed to update announcement", 
      error: error.message 
    });
  }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Private (Admin)
export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    await announcement.deleteOne();
    res.status(200).json({ message: "Announcement deleted successfully" });
  } catch (error) {
    console.error("Delete announcement error:", error);
    res.status(500).json({ 
      message: "Failed to delete announcement", 
      error: error.message 
    });
  }
};