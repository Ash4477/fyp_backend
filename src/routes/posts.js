import express from "express";
import {
  getComment,
  getAllComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// All comments for a specific post
router.get("/post/:postId", getAllComments);
router.post("/post/:postId", protect, createComment);

// Specific comment operations
router.get("/:id", getComment, getCommentById);
router.put("/:id", protect, getComment, updateComment);
router.delete("/:id", protect, getComment, deleteComment);

export default router;
