import express from "express";
import {
  getVisitor,
  getAllVisitors,
  getVisitorById,
  createVisitor,
  updateVisitor,
  deleteVisitor,
} from "../controllers/visitorController.js";

const router = express.Router();

router.get("/", getAllVisitors);
router.get("/:id", getVisitor, getVisitorById);
router.post("/", createVisitor);
router.put("/:id", getVisitor, updateVisitor);
router.delete("/:id", getVisitor, deleteVisitor);

export default router;
