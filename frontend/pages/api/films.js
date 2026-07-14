import dbConnect from "../../lib/dbConnect";
import Film from "../../models/Film";

// BUGFIX / AMÉLIORATION: l'ancienne route renvoyait tous les films sans
// possibilité de recherche/filtre/pagination côté serveur (tout se faisait
// côté client en mémoire). On ajoute un support optionnel de query params,
// tout en gardant la compatibilité (aucun paramètre = tous les films).
export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const { search, genre, page = 1, limit = 0 } = req.query;
    const query = {};

    if (search) {
      query.titre = { $regex: search, $options: "i" };
    }
    if (genre) {
      query.genre = { $regex: `^${genre}$`, $options: "i" };
    }

    let filmsQuery = Film.find(query).sort({ createdAt: -1 });

    if (Number(limit) > 0) {
      filmsQuery = filmsQuery.skip((Number(page) - 1) * Number(limit)).limit(Number(limit));
    }

    const films = await filmsQuery;
    return res.status(200).json(films);
  }

  if (req.method === "POST") {
    // Ajout d'un film (à réserver à un usage admin dans une vraie prod)
    try {
      const film = await Film.create(req.body);
      return res.status(201).json(film);
    } catch (error) {
      return res.status(400).json({ message: "Erreur de création", error: error.message });
    }
  }

  return res.status(405).json({ message: "Méthode non autorisée" });
}
