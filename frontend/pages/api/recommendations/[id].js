// pages/api/recommendations/[id].js
// Fait le pont entre le frontend et le micro-service IA (ml-service, Flask + scikit-learn).
// Le module IA calcule des similarités de contenu (genre, description, acteurs)
// et renvoie une liste de films similaires.
//
// Le micro-service ML fonctionne sur son propre dataset (data/movies_dataset.csv,
// indépendant de MongoDB), on l'interroge donc par TITRE de film et non par
// ObjectId Mongo. Si le micro-service est indisponible, on retombe sur une
// recommandation "de secours" basée simplement sur le genre en base MongoDB.

import dbConnect from "../../../lib/dbConnect";
import Film from "../../../models/Film";

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://localhost:8000";

export default async function handler(req, res) {
  const { id } = req.query;
  await dbConnect();

  const film = await Film.findById(id);
  if (!film) return res.status(404).json({ message: "Film non trouvé" });

  try {
    const response = await fetch(
      `${ML_SERVICE_URL}/recommend?titre=${encodeURIComponent(film.titre)}`,
      { signal: AbortSignal.timeout(3000) }
    );

    if (response.ok) {
      const data = await response.json();
      return res.status(200).json({ source: "ml-service", ...data });
    }
    throw new Error(`ML service a répondu ${response.status}`);
  } catch (err) {
    try {
      const similaires = await Film.find({
        _id: { $ne: id },
        genre: film.genre,
      }).limit(5);

      return res.status(200).json({
        source: "fallback-genre",
        recommendations: similaires,
      });
    } catch (fallbackErr) {
      return res.status(500).json({ message: "Erreur serveur", error: fallbackErr.message });
    }
  }
}
