import mongoose from "mongoose";

const FilmSchema = new mongoose.Schema(
  {
    titre: { type: String, required: true },
    image: String,
    description: String,
    genre: String,
    dateSortie: String,
    acteurs: [String],
    horaires: [String],
    prixTicket: { type: Number, default: 10 },
    vues: { type: Number, default: 0 },
    note: { type: Number, default: 0, min: 0, max: 5 }, // utilisé par le module IA de recommandation
  },
  { timestamps: true }
);

export default mongoose.models.Film || mongoose.model("Film", FilmSchema);
