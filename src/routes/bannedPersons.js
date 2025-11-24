import express from "express";
import { isUserAuthenticated, authorizeRoles } from "../middlewares/auth.js";
import {
  getBannedPersons,
  addBannedPerson,
  unbanPerson,
} from "../controllers/bannedPersonController.js";

const router = express.Router();

router.get("/", getBannedPersons);
router.post(
  "/",
  isUserAuthenticated,
  authorizeRoles("ADMIN", "MODERATOR"),
  addBannedPerson
);
router.delete(
  "/:id",
  isUserAuthenticated,
  authorizeRoles("ADMIN", "MODERATOR"),
  unbanPerson
);

export default router;
