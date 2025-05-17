import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import announcementsRouter from "./routes/announcements.js";
import facilitiesRouter from "./routes/facilities.js";
import reservationsRouter from "./routes/reservations.js";

dotenv.config();
const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/announcements", announcementsRouter);
app.use("/api/facilities", facilitiesRouter);
app.use("/api/reservations", reservationsRouter);

app.listen(3000, "0.0.0.0", () => {
  console.log("Server is running on port 3000");
});
