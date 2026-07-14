import Film from "../models/Film.js";
import Reservation from "../models/Reservation.js";

export async function getFilms(req, res) {
  const { search, genre, page = 1, limit = 0 } = req.query;
  const query = {};

  if (search) query.titre = { $regex: search, $options: "i" };
  if (genre) query.genre = { $regex: `^${genre}$`, $options: "i" };

  let filmsQuery = Film.find(query).sort({ createdAt: -1 });
  if (Number(limit) > 0) {
    filmsQuery = filmsQuery.skip((Number(page) - 1) * Number(limit)).limit(Number(limit));
  }

  const films = await filmsQuery;
  res.status(200).json(films);
}

export async function getFilmById(req, res) {
  try {
    const film = await Film.findByIdAndUpdate(
      req.params.id,
      { $inc: { vues: 1 } },
      { new: true }
    );
    if (!film) return res.status(404).json({ message: "Film non trouvé" });
    res.status(200).json(film);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}

export async function createFilm(req, res) {
  try {
    const film = await Film.create(req.body);
    res.status(201).json(film);
  } catch (error) {
    res.status(400).json({ message: "Erreur de création", error: error.message });
  }
}

export async function updateFilm(req, res) {
  try {
    const film = await Film.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!film) return res.status(404).json({ message: "Film non trouvé" });
    res.status(200).json(film);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}

export async function deleteFilm(req, res) {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);
    if (!film) return res.status(404).json({ message: "Film non trouvé" });
    res.status(200).json({ message: "Film supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}

export async function getFilmPopulaire(req, res) {
  try {
    const vingtQuatreHeuresAvant = new Date();
    vingtQuatreHeuresAvant.setHours(vingtQuatreHeuresAvant.getHours() - 24);

    const reservations = await Reservation.aggregate([
      { $match: { createdAt: { $gte: vingtQuatreHeuresAvant } } },
      { $group: { _id: "$filmId", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
    ]);

    if (reservations.length === 0) {
      return res.status(404).json({ message: "Aucun film populaire trouvé" });
    }

    const filmPopulaire = await Film.findById(reservations[0]._id);
    res.status(200).json(filmPopulaire);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
}
