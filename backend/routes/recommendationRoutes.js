import { Router } from "express";
import Film from "../models/Film.js";

const router = Router();
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://localhost:8000";

// Fait le pont vers le micro-service IA (voir /ml-service).
// On interroge le service ML par TITRE de film (son dataset est indépendant de MongoDB).
router.get("/:id", async (req, res) => {
  try {
    const film = await Film.findById(req.params.id);
    if (!film) return res.status(404).json({ message: "Film non trouvé" });

    const response = await fetch(
      `${ML_SERVICE_URL}/recommend?titre=${encodeURIComponent(film.titre)}`,
      { signal: AbortSignal.timeout(3000) }
    );

    if (!response.ok) throw new Error(`ML service a répondu ${response.status}`);
    const data = await response.json();
    res.status(200).json({ source: "ml-service", ...data });
  } catch (error) {
    try {
      const film = await Film.findById(req.params.id);
      const similaires = film
        ? await Film.find({ _id: { $ne: req.params.id }, genre: film.genre }).limit(5)
        : [];
      res.status(200).json({ source: "fallback-genre", recommendations: similaires });
    } catch (fallbackErr) {
      res.status(503).json({
        message: "Micro-service de recommandation indisponible",
        error: error.message,
      });
    }
  }
});

export default router;
