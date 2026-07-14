import Reservation from "../models/Reservation.js";
import Film from "../models/Film.js";

export async function createReservation(req, res) {
  try {
    const { filmId, nom, email, seats, horaires, seance } = req.body;

    if (!filmId || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ error: "filmId et seats sont requis" });
    }

    const film = await Film.findById(filmId);
    if (!film) return res.status(404).json({ error: "Film introuvable" });

    const seanceKey = seance || (horaires && horaires[0]) || "default";

    // Vérification anti-conflit: un siège ne peut être réservé deux fois pour la même séance
    const existantes = await Reservation.find({ filmId, seance: seanceKey });
    const siegesDejaPris = new Set(existantes.flatMap((r) => r.seats));
    const conflit = seats.find((s) => siegesDejaPris.has(s));
    if (conflit) {
      return res.status(409).json({ error: `Le siège ${conflit} est déjà réservé pour cette séance.` });
    }

    const prixTotal = (film.prixTicket || 10) * seats.length;

    const newReservation = await Reservation.create({
      filmId,
      userId: req.user?._id,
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
    res.status(500).json({ error: "Erreur serveur", message: error.message });
  }
}

export async function getReservations(req, res) {
  const reservations = await Reservation.find().sort({ createdAt: -1 });
  res.status(200).json(reservations);
}

export async function getReservationById(req, res) {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ success: false, message: "Réservation non trouvée" });
    }
    res.status(200).json({ success: true, data: reservation });
  } catch (error) {
    res.status(500).json({ success: false, message: "Erreur serveur", error: error.message });
  }
}

export async function payReservation(req, res) {
  try {
    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { isPaid: true },
      { new: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: "Réservation non trouvée" });
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Erreur serveur", error: error.message });
  }
}

export async function getReservationsByUser(req, res) {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: "Email manquant" });

  try {
    const reservations = await Reservation.find({ email });
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}
