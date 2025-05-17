import Facility from "../models/facility.js";

const getAllFacilities = async (req, res) => {
  try {
    const facilities = await Facility.find();
    res.status(200).json(facilities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFacilityById = async (req, res) => {
  res.json(res.facility);
};

const createFacility = async (req, res) => {
  const {
    name,
    imageUrl,
    description,
    totalCapacity,
    availableCapacity,
    isPaidService,
    pricePerHour,
    rules,
    openTime,
    closeTime,
  } = req.body;

  const facility = new Facility({
    name,
    imageUrl,
    description,
    totalCapacity,
    availableCapacity,
    isPaidService,
    pricePerHour,
    rules,
    openTime,
    closeTime,
  });

  try {
    await facility.save();
    res.status(201).json(facility);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateFacility = async (req, res) => {
  if (req.body.name != null) {
    res.facility.name = req.body.name;
  }
  if (req.body.imageUrl != null) {
    res.facility.imageUrl = req.body.imageUrl;
  }
  if (req.body.description != null) {
    res.facility.description = req.body.description;
  }
  if (req.body.totalCapacity != null) {
    res.facility.totalCapacity = req.body.totalCapacity;
  }
  if (req.body.availableCapacity != null) {
    res.facility.availableCapacity = req.body.availableCapacity;
  }
  if (req.body.isPaidService != null) {
    res.facility.isPaidService = req.body.isPaidService;
  }
  if (req.body.pricePerHour != null) {
    res.facility.pricePerHour = req.body.pricePerHour;
  }
  if (req.body.rules != null) {
    res.facility.rules = req.body.rules;
  }
  if (req.body.openTime != null) {
    res.facility.openTime = req.body.openTime;
  }
  if (req.body.closeTime != null) {
    res.facility.closeTime = req.body.closeTime;
  }

  try {
    const updatedFacility = await res.facility.save();
    res.json(updatedFacility);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteFacility = async (req, res) => {
  try {
    await res.facility.deleteOne();
    res.json({ message: "Facility deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware
const getFacility = async (req, res, next) => {
  let facility;
  try {
    facility = await Facility.findById(req.params.id);
    if (facility == null) {
      return res.status(404).json({ message: "Facility not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  res.facility = facility;
  next();
};

export {
  getFacility,
  getAllFacilities,
  getFacilityById,
  createFacility,
  updateFacility,
  deleteFacility,
};
