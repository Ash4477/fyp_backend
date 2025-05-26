import express from "express";
import {
  getTicket,
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../controllers/maintenanceTicketController.js";

const router = express.Router();

router.get("/", getAllTickets);
router.get("/:id", getTicket, getTicketById);
router.post("/", createTicket);
router.patch("/:id", getTicket, updateTicket);
router.delete("/:id", getTicket, deleteTicket);

export default router;
