import MaintenanceTicket from "../models/maintenanceTicket.js";

// GET all tickets
const getAllTickets = async (req, res) => {
  try {
    const tickets = await MaintenanceTicket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET one ticket
const getTicketById = async (req, res) => {
  res.json(res.ticket);
};

// POST create ticket
const createTicket = async (req, res) => {
  const { title, description, status, type, createdAt, closedAt } = req.body;

  const ticket = new MaintenanceTicket({
    title,
    description,
    status,
    type,
    createdAt: createdAt || new Date(),
    closedAt: closedAt || null,
  });

  try {
    const newTicket = await ticket.save();
    res.status(201).json(newTicket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PATCH update ticket
const updateTicket = async (req, res) => {
  const { title, description, status, type, closedAt } = req.body;

  if (title != null) res.ticket.title = title;
  if (description != null) res.ticket.description = description;
  if (status != null) res.ticket.status = status;
  if (type != null) res.ticket.type = type;
  if (closedAt !== undefined) res.ticket.closedAt = closedAt;

  try {
    const updatedTicket = await res.ticket.save();
    res.json(updatedTicket);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE a ticket
const deleteTicket = async (req, res) => {
  try {
    await res.ticket.deleteOne();
    res.json({ message: "Maintenance ticket deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware to get a ticket by ID
const getTicket = async (req, res, next) => {
  let ticket;
  try {
    ticket = await MaintenanceTicket.findById(req.params.id);
    if (ticket == null) {
      return res.status(404).json({ message: "Maintenance ticket not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  res.ticket = ticket;
  next();
};

export {
  getTicket,
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};
