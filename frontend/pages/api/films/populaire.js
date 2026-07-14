import dbConnect from "../../../lib/dbConnect";
import Reservation from "../../../models/Reservation";
import Film from "../../../models/Film";

export default async function handler(req, res) {
  await dbConnect();

  try {
    // Trouver les réservations des dernières 24 heures
    const vingtQuatreHeuresAvant = new Date();
    vingtQuatreHeuresAvant.setHours(vingtQuatreHeuresAvant.getHours() - 24);
    console.log("Date limite (24 heures avant) :", vingtQuatreHeuresAvant);

    const reservations = await Reservation.aggregate([
      { $match: { createdAt: { $gte: vingtQuatreHeuresAvant } } },
      { $group: { _id: "$filmId", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    console.log("Réservations agrégées :", reservations);

    if (reservations.length === 0) {
      return res.status(404).json({ message: "Aucun film populaire trouvé" });
    }

    const filmPopulaire = await Film.findById(reservations[0]._id);
    console.log("Film populaire trouvé :", filmPopulaire);

    res.status(200).json(filmPopulaire);
  } catch (error) {
    console.error("Erreur film populaire :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
}
