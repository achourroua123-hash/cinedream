import { Router } from "express";
import { getReservationsByUser } from "../controllers/reservationController.js";

const router = Router();

router.get("/reservations", getReservationsByUser);

export default router;
