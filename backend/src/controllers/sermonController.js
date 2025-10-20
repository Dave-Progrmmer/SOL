import Sermon from "../models/Sermon.js";

// @desc    Create new sermon
// @route   POST /api/sermons
// @access  Private (Admin)
export const createSermon = async (req, res) => {
  try {
    const { title, speaker, description, mediaUrl, mediaType, thumbnailUrl, publishedAt } = req.body;

    if (!title || !mediaUrl || !mediaType) {
      return res.status(400).json({ 
        message: "Title, media URL, and media type are required" 
      });
    }

    if (!["video", "audio"].includes(mediaType)) {
      return res.status(400).json({ message: "Media type must be 'video' or 'audio'" });
    }

    const sermon = await Sermon.create({
      title,
      speaker,
      description,
      mediaUrl,
      mediaType,
      thumbnailUrl,
      publishedAt: publishedAt || Date.now(),
      uploadedBy: req.user._id,
    });

    const populatedSermon = await Sermon.findById(sermon._id)
      .populate("uploadedBy", "name email");

    res.status(201).json(populatedSermon);
  } catch (error) {
    console.error("Create sermon error:", error);
    res.status(500).json({ 
      message: "Failed to create sermon", 
      error: error.message 
    });
  }
};

// @desc    Get all sermons
// @route   GET /api/sermons
// @access  Public
export const getSermons = async (req, res) => {
  try {
    const { mediaType, speaker } = req.query;
    
    const filter = {};
    if (mediaType) filter.mediaType = mediaType;
    if (speaker) filter.speaker = new RegExp(speaker, "i");

    const sermons = await Sermon.find(filter)
      .populate("uploadedBy", "name email")
      .sort({ publishedAt: -1 });
    
    res.status(200).json(sermons);
  } catch (error) {
    console.error("Get sermons error:", error);
    res.status(500).json({ 
      message: "Failed to fetch sermons", 
      error: error.message 
    });
  }
};

// @desc    Get single sermon
// @route   GET /api/sermons/:id
// @access  Public
export const getSermonById = async (req, res) => {
  try {
    const sermon = await Sermon.findById(req.params.id)
      .populate("uploadedBy", "name email");

    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    res.status(200).json(sermon);
  } catch (error) {
    console.error("Get sermon error:", error);
    res.status(500).json({ 
      message: "Failed to fetch sermon", 
      error: error.message 
    });
  }
};

// @desc    Update sermon
// @route   PUT /api/sermons/:id
// @access  Private (Admin)
export const updateSermon = async (req, res) => {
  try {
    const { title, speaker, description, mediaUrl, mediaType, thumbnailUrl, publishedAt } = req.body;

    const sermon = await Sermon.findById(req.params.id);

    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    if (mediaType && !["video", "audio"].includes(mediaType)) {
      return res.status(400).json({ message: "Media type must be 'video' or 'audio'" });
    }

    sermon.title = title || sermon.title;
    sermon.speaker = speaker || sermon.speaker;
    sermon.description = description || sermon.description;
    sermon.mediaUrl = mediaUrl || sermon.mediaUrl;
    sermon.mediaType = mediaType || sermon.mediaType;
    sermon.thumbnailUrl = thumbnailUrl || sermon.thumbnailUrl;
    sermon.publishedAt = publishedAt || sermon.publishedAt;

    const updatedSermon = await sermon.save();
    await updatedSermon.populate("uploadedBy", "name email");

    res.status(200).json(updatedSermon);
  } catch (error) {
    console.error("Update sermon error:", error);
    res.status(500).json({ 
      message: "Failed to update sermon", 
      error: error.message 
    });
  }
};

// @desc    Delete sermon
// @route   DELETE /api/sermons/:id
// @access  Private (Admin)
export const deleteSermon = async (req, res) => {
  try {
    const sermon = await Sermon.findById(req.params.id);

    if (!sermon) {
      return res.status(404).json({ message: "Sermon not found" });
    }

    await sermon.deleteOne();
    res.status(200).json({ message: "Sermon deleted successfully" });
  } catch (error) {
    console.error("Delete sermon error:", error);
    res.status(500).json({ 
      message: "Failed to delete sermon", 
      error: error.message 
    });
  }
};