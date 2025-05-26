import express from "express";
import {
  getBill,
  getAllBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
} from "../controllers/billController.js";

const router = express.Router();

router.get("/", getAllBills);
router.get("/:id", getBill, getBillById);
router.post("/", createBill);
router.patch("/:id", getBill, updateBill);
router.delete("/:id", getBill, deleteBill);

export default router;
