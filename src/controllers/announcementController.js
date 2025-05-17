import Announcement from "../models/announcement.js";

const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find();
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnnouncementById = async (req, res) => {
  res.json(res.announcement);
};

const createAnnouncement = async (req, res) => {
  const { title, description, isUrgent } = req.body;
  const announcement = new Announcement({ title, description, isUrgent });
  try {
    await announcement.save();
    res.status(201).json(announcement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateAnnouncement = async (req, res) => {
  if (req.body.title != null) {
    res.announcement.title = req.body.title;
  }
  if (req.body.description != null) {
    res.announcement.description = req.body.description;
  }
  if (req.body.isUrgent != null) {
    res.announcement.isUrgent = req.body.isUrgent;
  }

  try {
    const updatedAnnouncement = await res.announcement.save();
    res.json(updatedAnnouncement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    await res.announcement.deleteOne();
    res.json({ message: "Announcement deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware
const getAnnouncement = async (req, res, next) => {
  let announcement;
  try {
    announcement = await Announcement.findById(req.params.id);
    if (announcement == null) {
      return res.status(404).json({ message: "Announcement not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  res.announcement = announcement;
  next();
};

export {
  getAnnouncement,
  getAllAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};
