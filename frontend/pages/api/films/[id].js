import dbConnect from "../../../lib/dbConnect";
import Film from "../../../models/Film";

export default async function handler(req, res) {
  const { id } = req.query;

  await dbConnect();

  if (req.method === "GET") {
    try {
      // BUGFIX/AMÉLIORATION: on incrémente le compteur de vues à chaque
      // consultation, utilisé pour le film populaire ET pour le module IA.
      const film = await Film.findByIdAndUpdate(
        id,
        { $inc: { vues: 1 } },
        { new: true }
      );
      if (!film) {
        return res.status(404).json({ message: "Film non trouvé" });
      }
      return res.status(200).json(film);
    } catch (error) {
      return res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
  }

  if (req.method === "PUT") {
    try {
      const film = await Film.findByIdAndUpdate(id, req.body, { new: true });
      if (!film) return res.status(404).json({ message: "Film non trouvé" });
      return res.status(200).json(film);
    } catch (error) {
      return res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
  }

  if (req.method === "DELETE") {
    try {
      const film = await Film.findByIdAndDelete(id);
      if (!film) return res.status(404).json({ message: "Film non trouvé" });
      return res.status(200).json({ message: "Film supprimé" });
    } catch (error) {
      return res.status(500).json({ message: "Erreur serveur", error: error.message });
    }
  }

  return res.status(405).json({ message: "Méthode non autorisée" });
}
