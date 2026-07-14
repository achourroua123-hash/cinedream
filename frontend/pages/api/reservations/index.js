// pages/api/reservations/index.js
import dbConnect from "../../../lib/dbConnect";
import Reservation from "../../../models/Reservation";
import Film from "../../../models/Film";
import { getUserFromRequest } from "../../../lib/auth";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "POST") {
    try {
      const { filmId, nom, email, seats, horaires, seance } = req.body;

      if (!filmId || !Array.isArray(seats) || seats.length === 0) {
        return res.status(400).json({ error: "filmId et seats sont requis" });
      }

      const film = await Film.findById(filmId);
      if (!film) {
        return res.status(404).json({ error: "Film introuvable" });
      }

      // BUGFIX: aucune vérification n'existait auparavant -> deux clients pouvaient
      // réserver le même siège pour la même séance. On vérifie les conflits ici.
      const seanceKey = seance || (horaires && horaires[0]) || "default";
      const existantes = await Reservation.find({ filmId, seance: seanceKey });
      const siegesDejaPris = new Set(existantes.flatMap((r) => r.seats));
      const conflit = seats.find((s) => siegesDejaPris.has(s));
      if (conflit) {
        return res.status(409).json({
          error: `Le siège ${conflit} est déjà réservé pour cette séance.`,
        });
      }

      // Si l'utilisateur est authentifié, on associe la réservation à son compte
      const currentUser = getUserFromRequest(req);

      const prixTotal = (film.prixTicket || 10) * seats.length;

      const newReservation = await Reservation.create({
        filmId,
        userId: currentUser?._id,
        titre: film.titre,
        genre: film.genre,
        dateSortie: film.dateSortie,
        horaires,
        seance: seanceKey,
        nom,
        email,
        prixTotal,
        seats,
      });

      res.status(201).json(newReservation);
    } catch (error) {
      console.error("Erreur lors de la création de la réservation:", error);
      res.status(500).json({ error: "Erreur serveur" });
    }
  } else if (req.method === "GET") {
    // Liste des réservations (usage admin), protégée par authentification
    const currentUser = getUserFromRequest(req);
    if (!currentUser) return res.status(401).json({ error: "Non autorisé" });
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.status(200).json(reservations);
  } else {
    res.status(405).json({ error: "Méthode non autorisée" });
  }
}
