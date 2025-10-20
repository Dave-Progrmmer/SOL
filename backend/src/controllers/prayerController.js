import Prayer from "../models/Prayer.js";

// @desc    Create new prayer request
// @route   POST /api/prayers
// @access  Public/Private
export const createPrayer = async (req, res) => {
  try {
    const { message, fromName } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Prayer message is required" });
    }

    const prayerData = {
      message,
      fromName: fromName || "Anonymous",
    };

    // If user is logged in, attach user ID
    if (req.user) {
      prayerData.user = req.user._id;
    }

    const prayer = await Prayer.create(prayerData);

    const populatedPrayer = await Prayer.findById(prayer._id)
      .populate("user", "name email");

    res.status(201).json(populatedPrayer);
  } catch (error) {
    console.error("Create prayer error:", error);
    res.status(500).json({ 
      message: "Failed to create prayer request", 
      error: error.message 
    });
  }
};

// @desc    Get all prayer requests
// @route   GET /api/prayers
// @access  Private (Admin)
export const getPrayers = async (req, res) => {
  try {
    const { answered } = req.query;
    
    const filter = {};
    if (answered !== undefined) filter.answered = answered === "true";

    const prayers = await Prayer.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    
    res.status(200).json(prayers);
  } catch (error) {
    console.error("Get prayers error:", error);
    res.status(500).json({ 
      message: "Failed to fetch prayer requests", 
      error: error.message 
    });
  }
};

// @desc    Get single prayer request
// @route   GET /api/prayers/:id
// @access  Private
export const getPrayerById = async (req, res) => {
  try {
    const prayer = await Prayer.findById(req.params.id)
      .populate("user", "name email");

    if (!prayer) {
      return res.status(404).json({ message: "Prayer request not found" });
    }

    res.status(200).json(prayer);
  } catch (error) {
    console.error("Get prayer error:", error);
    res.status(500).json({ 
      message: "Failed to fetch prayer request", 
      error: error.message 
    });
  }
};

// @desc    Mark prayer as answered
// @route   PUT /api/prayers/:id/answer
// @access  Private (Admin)
export const markPrayerAnswered = async (req, res) => {
  try {
    const prayer = await Prayer.findById(req.params.id);

    if (!prayer) {
      return res.status(404).json({ message: "Prayer request not found" });
    }

    prayer.answered = true;
    const updatedPrayer = await prayer.save();
    await updatedPrayer.populate("user", "name email");

    res.status(200).json(updatedPrayer);
  } catch (error) {
    console.error("Update prayer error:", error);
    res.status(500).json({ 
      message: "Failed to update prayer request", 
      error: error.message 
    });
  }
};

// @desc    Delete prayer request
// @route   DELETE /api/prayers/:id
// @access  Private (Admin)
export const deletePrayer = async (req, res) => {
  try {
    const prayer = await Prayer.findById(req.params.id);

    if (!prayer) {
      return res.status(404).json({ message: "Prayer request not found" });
    }

    await prayer.deleteOne();
    res.status(200).json({ message: "Prayer request deleted successfully" });
  } catch (error) {
    console.error("Delete prayer error:", error);
    res.status(500).json({ 
      message: "Failed to delete prayer request", 
      error: error.message 
    });
  }
};

// @desc    Get user's own prayer requests
// @route   GET /api/prayers/my-prayers
// @access  Private
export const getMyPrayers = async (req, res) => {
  try {
    const prayers = await Prayer.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    
    res.status(200).json(prayers);
  } catch (error) {
    console.error("Get my prayers error:", error);
    res.status(500).json({ 
      message: "Failed to fetch your prayer requests", 
      error: error.message 
    });
  }
};