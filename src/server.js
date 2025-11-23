import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import ErrorHandler from "./middlewares/error.js";
import usersRouter from "./routes/users.js";
import announcementsRouter from "./routes/announcements.js";
import facilitiesRouter from "./routes/facilities.js";
import reservationsRouter from "./routes/reservations.js";
import maintenanceTicketsRouter from "./routes/maintenanceTickets.js";
import billsRouter from "./routes/bills.js";
import paymentCardsRouter from "./routes/paymentCards.js";
import visitorsRouter from "./routes/visitors.js";
import postsRouter from "./routes/posts.js";
import commentsRouter from "./routes/comments.js";
import productsRouter from "./routes/products.js";
import servicesRouter from "./routes/services.js";
import ordersRouter from "./routes/orders.js";
import paymentsRouter from "./routes/payments.js";
import reportRouter from "./routes/reports.js";
import moderationRouter from "./routes/moderationCases.js";
import areaRouter from "./routes/areas.js";

dotenv.config();
const app = express();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/users", usersRouter);
app.use("/api/announcements", announcementsRouter);
app.use("/api/facilities", facilitiesRouter);
app.use("/api/reservations", reservationsRouter);
app.use("/api/maintenance_tickets", maintenanceTicketsRouter);
app.use("/api/bills", billsRouter);
app.use("/api/payment_cards", paymentCardsRouter);
app.use("/api/visitors", visitorsRouter);
app.use("/api/posts", postsRouter);
app.use("/api/comments", commentsRouter);
app.use("/api/products", productsRouter);
app.use("/api/services", servicesRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/reports", reportRouter);
app.use("/api/moderation", moderationRouter);
app.use("/api/areas", areaRouter);

app.use("/success", (req, res) => {
  res.send("Payment successful");
});

app.use("/cancel", (req, res) => {
  res.send("Payment cancelled");
});

app.use(ErrorHandler);

app.listen(4000, "0.0.0.0", () => {
  console.log("Server is running on port 4000");
});
