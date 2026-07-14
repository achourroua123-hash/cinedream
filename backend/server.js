import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import filmRoutes from "./routes/filmRoutes.js";
import reservationRoutes from "./routes/reservationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";

const app = express();

// --- Middlewares globaux ---
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());

// Limite le nombre de requêtes (protection basique contre le brute-force / DoS)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

// --- Routes ---
app.get("/", (req, res) => {
  res.json({ message: "🎬 API CinéDream — backend Node.js/Express opérationnel" });
});

app.use("/api/auth", authRoutes);
app.use("/api/films", filmRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/user", userRoutes);
app.use("/api/recommendations", recommendationRoutes);

// --- Gestion des erreurs ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend CinéDream lancé sur http://localhost:${PORT}`);
  });
});

export default app;
