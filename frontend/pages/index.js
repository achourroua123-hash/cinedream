import { useEffect, useState } from "react";
import Link from "next/link";
import { useAtom } from "jotai";
import { userAtom } from "../atoms/authAtoms";
import styles from "../styles/Home.module.css";

export default function Home() {
  const [films, setFilms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [user] = useAtom(userAtom);
  const [filmPopulaire, setFilmPopulaire] = useState(null);

  useEffect(() => {
    // Récupérer tous les films
    fetch("/api/films")
      .then((res) => res.json())
      .then((data) => {
        setFilms(data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des films :", error);
      });

    // Récupérer le film populaire
    fetch("/api/films/populaire")
      .then((res) => (res.ok ? res.json() : null)) // BUGFIX: ignorer les réponses 404/erreur
      .then((data) => {
        if (data) setFilmPopulaire(data);
      })
      .catch((err) => {
        console.error("Erreur film populaire :", err);
      });
  }, []);

  const filteredFilms = films.filter((film) =>
    film.titre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.page}>
      {/* Message de bienvenue */}
      <div className={styles.welcome}>
        <p>
          {user ? `Bienvenue, ${user.prenom} ${user.nom} !` : "Bienvenue invité !"}
        </p>
      </div>

      {/* Film populaire de la semaine */}
      {filmPopulaire && (
        <div className={styles.populaireSection}>
          <h2>🔥 Film Populaire de la Semaine</h2>
          <div className={styles.populaireCard}>
            <img src={filmPopulaire.image} alt={filmPopulaire.titre} />
            <div>
              <h3>{filmPopulaire.titre}</h3>
              <p>{filmPopulaire.description}</p>
              <p><strong>Genre :</strong> {filmPopulaire.genre}</p>
              <p><strong>Date de sortie :</strong> {filmPopulaire.dateSortie}</p>
              <Link href={`/film/${filmPopulaire._id}`}>
                <button className={styles.button}>Voir le film</button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <h1 className={styles.title}>Films disponibles</h1>

      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Rechercher un film"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <span className={styles.searchIcon}>🔍</span>
      </div>

      <div className={styles.filmContainer}>
        {filteredFilms.length > 0 ? (
          filteredFilms.map((film) => (
            <div key={film._id} className={styles.filmCard}>
              <Link href={`/film/${film._id}`} legacyBehavior>
                <a>
                  <img src={film.image} alt={film.titre} />
                  <div className={styles.filmCardContent}>
                    <h2>{film.titre}</h2>
                    <p>{film.description}</p>
                  </div>
                </a>
              </Link>
            </div>
          ))
        ) : (
          <p>Aucun film trouvé pour votre recherche.</p>
        )}

        
      </div>
    </div>
  );
}
