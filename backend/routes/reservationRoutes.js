import { Router } from "express";
import {
  createReservation,
  getReservations,
  getReservationById,
  payReservation,
  getReservationsByUser,
} from "../controllers/reservationController.js";
import { authRequired, authOptional } from "../middlewares/auth.js";

const router = Router();

router.post("/", authOptional, createReservation);
router.get("/", authRequired, getReservations);
router.get("/:id", getReservationById);
router.put("/:id", payReservation);

export default router;
