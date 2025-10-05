import express from "express";
import upload from "../multer.js";
import { isUserAuthenticated } from "../middlewares/auth.js";
import {
  createUser,
  activateUser,
  resendActivationCode,
  loginUser,
  logoutUser,
  getUserInfo,
  updateUserInfo,
  updateProfilePicture,
  updateEmergencyContact,
  changePassword,
  getUserById,
  getUsers,
  toggleFollowUser,
} from "../controllers/userController.js";

const router = express.Router();

// Protected routes (require authentication)
router.post("/logout", isUserAuthenticated, logoutUser);
router.get("/me", isUserAuthenticated, getUserInfo);
router.put("/update-info", isUserAuthenticated, updateUserInfo);
router.put(
  "/update-profile-picture",
  isUserAuthenticated,
  upload.single("profilePicture"),
  updateProfilePicture
);
router.put(
  "/update-emergency-contact",
  isUserAuthenticated,
  updateEmergencyContact
);
router.put("/change-password", isUserAuthenticated, changePassword);

// Public routes
router.post("/register", upload.single("file"), createUser);
router.post("/activation", activateUser);
router.post("/resend-activation", resendActivationCode);
router.post("/login", loginUser);
router.post("/follow/:userId", isUserAuthenticated, toggleFollowUser);
router.get("/:id", getUserById);
router.get("/", getUsers);

export default router;
