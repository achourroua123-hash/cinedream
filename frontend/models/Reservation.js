// models/Reservation.js
import mongoose from "mongoose";

const ReservationSchema = new mongoose.Schema(
  {
    filmId: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // BUGFIX: relie la réservation à l'utilisateur connecté
    titre: String,
    genre: String,
    dateSortie: String,
    horaires: [String],
    seance: String, // créneau horaire choisi (utilisé pour éviter les doublons de sièges)
    nom: String,
    email: String,
    prixTotal: Number,
    seats: [String],
    isPaid: { type: Boolean, default: false }, // BUGFIX: champ manquant, jamais persisté avant
  },
  {
    timestamps: true,
  }
);

ReservationSchema.index({ filmId: 1, seance: 1 });

export default mongoose.models.Reservation ||
  mongoose.model("Reservation", ReservationSchema);
