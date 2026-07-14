import "dotenv/config";
import { connectDB } from "../config/db.js";
import Film from "../models/Film.js";
import mongoose from "mongoose";

const films = [
  {
    titre: "Inception",
    image: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    description: "Un voleur qui s'infiltre dans les rêves doit implanter une idée dans l'esprit d'un PDG.",
    genre: "Science-Fiction",
    dateSortie: "2010-07-16",
    acteurs: ["Leonardo DiCaprio", "Elliot Page", "Tom Hardy"],
    horaires: ["14:00", "17:30", "20:30"],
    prixTicket: 12,
    note: 4.7,
  },
  {
    titre: "Interstellar",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "Un groupe d'explorateurs traverse un trou de ver pour sauver l'humanité.",
    genre: "Science-Fiction",
    dateSortie: "2014-11-05",
    acteurs: ["Matthew McConaughey", "Anne Hathaway"],
    horaires: ["15:00", "19:00"],
    prixTicket: 12,
    note: 4.8,
  },
  {
    titre: "Dune",
    image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "Paul Atréides doit protéger sa famille et le peuple d'Arrakis.",
    genre: "Science-Fiction",
    dateSortie: "2021-10-22",
    acteurs: ["Timothée Chalamet", "Zendaya"],
    horaires: ["16:00", "20:00"],
    prixTicket: 14,
    note: 4.5,
  },
  {
    titre: "The Batman",
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman traque un tueur en série qui s'attaque à l'élite de Gotham.",
    genre: "Action",
    dateSortie: "2022-03-04",
    acteurs: ["Robert Pattinson", "Zoë Kravitz"],
    horaires: ["18:00", "21:30"],
    prixTicket: 13,
    note: 4.3,
  },
  {
    titre: "Titanic",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "L'histoire d'amour tragique entre Jack et Rose à bord du Titanic.",
    genre: "Romance",
    dateSortie: "1997-12-19",
    acteurs: ["Leonardo DiCaprio", "Kate Winslet"],
    horaires: ["17:00", "20:15"],
    prixTicket: 10,
    note: 4.6,
  },
  {
    titre: "Coco",
    image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    description: "Un jeune garçon voyage au Pays des Morts pour percer le secret de sa famille.",
    genre: "Animation",
    dateSortie: "2017-11-22",
    acteurs: ["Anthony Gonzalez", "Gael García Bernal"],
    horaires: ["13:00", "15:30"],
    prixTicket: 9,
    note: 4.9,
  },
];

async function run() {
  await connectDB();
  await Film.deleteMany({});
  const result = await Film.insertMany(films);
  console.log(`✅ ${result.length} films insérés`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
