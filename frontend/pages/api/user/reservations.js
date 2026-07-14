// pages/api/user/reservations.js
import dbConnect from "../../../lib/dbConnect";
import Reservation from "../../../models/Reservation";

export default async function handler(req, res) {
  await dbConnect();

  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: "Email manquant" });
  }

  try {
    const reservations = await Reservation.find({ email });
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
}
