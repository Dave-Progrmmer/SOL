import Event from "../models/Event.js";

// @desc    Create new event
// @route   POST /api/events
// @access  Private
export const createEvent = async (req, res) => {
  try {
    const { title, description, location, startAt, endAt } = req.body;

    if (!title || !startAt) {
      return res.status(400).json({ message: "Title and start date are required" });
    }

    const event = await Event.create({
      title,
      description,
      location,
      startAt,
      endAt,
      createdBy: req.user._id,
    });

    const populatedEvent = await Event.findById(event._id)
      .populate("createdBy", "name email");

    res.status(201).json(populatedEvent);
  } catch (error) {
    console.error("Create event error:", error);
    res.status(500).json({ 
      message: "Failed to create event", 
      error: error.message 
    });
  }
};

// @desc    Get all events
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res) => {
  try {
    const { approved, upcoming } = req.query;
    
    const filter = {};
    if (approved !== undefined) filter.approved = approved === "true";
    
    if (upcoming === "true") {
      filter.startAt = { $gte: new Date() };
    }

    const events = await Event.find(filter)
      .populate("createdBy", "name email")
      .sort({ startAt: 1 });
    
    res.status(200).json(events);
  } catch (error) {
    console.error("Get events error:", error);
    res.status(500).json({ 
      message: "Failed to fetch events", 
      error: error.message 
    });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    console.error("Get event error:", error);
    res.status(500).json({ 
      message: "Failed to fetch event", 
      error: error.message 
    });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private
export const updateEvent = async (req, res) => {
  try {
    const { title, description, location, startAt, endAt, approved } = req.body;

    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if user is the creator or admin
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this event" });
    }

    event.title = title || event.title;
    event.description = description || event.description;
    event.location = location || event.location;
    event.startAt = startAt || event.startAt;
    event.endAt = endAt || event.endAt;
    
    // Only admin can approve events
    if (approved !== undefined && req.user.role === "admin") {
      event.approved = approved;
    }

    const updatedEvent = await event.save();
    await updatedEvent.populate("createdBy", "name email");

    res.status(200).json(updatedEvent);
  } catch (error) {
    console.error("Update event error:", error);
    res.status(500).json({ 
      message: "Failed to update event", 
      error: error.message 
    });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if user is the creator or admin
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this event" });
    }

    await event.deleteOne();
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Delete event error:", error);
    res.status(500).json({ 
      message: "Failed to delete event", 
      error: error.message 
    });
  }
};