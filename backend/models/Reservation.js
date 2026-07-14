import mongoose from "mongoose";

const ReservationSchema = new mongoose.Schema(
  {
    filmId: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    titre: String,
    genre: String,
    dateSortie: String,
    horaires: [String],
    seance: String,
    nom: String,
    email: String,
    prixTotal: Number,
    seats: [String],
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ReservationSchema.index({ filmId: 1, seance: 1 });

export default mongoose.models.Reservation || mongoose.model("Reservation", ReservationSchema);
