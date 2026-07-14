import { Router } from "express";
import {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
  getFilmPopulaire,
} from "../controllers/filmController.js";
import { authRequired, adminRequired } from "../middlewares/auth.js";

const router = Router();

router.get("/populaire", getFilmPopulaire); // avant /:id pour éviter le conflit de route
router.get("/", getFilms);
router.get("/:id", getFilmById);
router.post("/", authRequired, adminRequired, createFilm);
router.put("/:id", authRequired, adminRequired, updateFilm);
router.delete("/:id", authRequired, adminRequired, deleteFilm);

export default router;
