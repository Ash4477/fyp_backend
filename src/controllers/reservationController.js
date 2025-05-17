import Reservation from "../models/reservation.js";

const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReservationById = async (req, res) => {
  res.json(res.reservation);
};

const createReservation = async (req, res) => {
  const { facilityId, residentId, date, durationInHours } = req.body;
  const reservation = new Reservation({
    facilityId,
    residentId,
    date,
    durationInHours,
  });
  try {
    await reservation.save();
    res.status(201).json(reservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateReservation = async (req, res) => {
  if (req.body.facilityId != null) {
    res.reservation.facilityId = req.body.facilityId;
  }
  if (req.body.residentId != null) {
    res.reservation.residentId = req.body.residentId;
  }
  if (req.body.date != null) {
    res.reservation.date = req.body.date;
  }
  if (req.body.durationInHours != null) {
    res.reservation.durationInHours = req.body.durationInHours;
  }

  try {
    const updatedReservation = await res.reservation.save();
    res.json(updatedReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteReservation = async (req, res) => {
  try {
    await res.reservation.deleteOne();
    res.json({ message: "Reservation deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware
const getReservation = async (req, res, next) => {
  let reservation;
  try {
    reservation = await Reservation.findById(req.params.id);
    if (reservation == null) {
      return res.status(404).json({ message: "Reservation not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  res.reservation = reservation;
  next();
};

export {
  getReservation,
  getAllReservations,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
};
