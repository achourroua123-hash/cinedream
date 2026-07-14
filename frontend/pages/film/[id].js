// pages/film/[id].js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import styles from "../../styles/FilmDetail.module.css";

export default function FilmDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [film, setFilm] = useState(null);
  const [recommandations, setRecommandations] = useState([]);

  useEffect(() => {
    if (!id) return;

    const fetchFilm = async () => {
      try {
        const res = await fetch(`/api/films/${id}`);
        const data = await res.json();
        setFilm(data);
      } catch (error) {
        console.error("Erreur lors du chargement du film :", error);
      }
    };

    // Suggestions générées par le module d'intelligence artificielle (content-based filtering)
    const fetchRecommandations = async () => {
      try {
        const res = await fetch(`/api/recommendations/${id}`);
        if (!res.ok) return;
        const data = await res.json();
        setRecommandations(data.recommendations || []);
      } catch (error) {
        console.error("Erreur lors du chargement des recommandations :", error);
      }
    };

    fetchFilm();
    fetchRecommandations();
  }, [id]);

  const handleReservation = () => {
    router.push(`/select-seats/${id}`);
  };

  if (!film) return <div>Chargement...</div>;

  return (
    <div className={styles.container || ""}>
      <h1>{film.titre}</h1>
      <p><strong>Genre :</strong> {film.genre}</p>
      <p><strong>Date de sortie :</strong> {film.dateSortie}</p>
      {film.note ? <p><strong>Note :</strong> {film.note} / 5</p> : null}
      <p><strong>Description :</strong> {film.description || "Aucune description disponible."}</p>

      <button onClick={handleReservation}>
        Réserver
      </button>

      {recommandations.length > 0 && (
        <section style={{ marginTop: "2rem" }}>
          <h2>🤖 Vous aimerez peut-être aussi</h2>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {recommandations.map((r) => (
              <Link key={r._id || r.id} href={`/film/${r._id || r.id}`}>
                <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: "0.5rem", width: 150, cursor: "pointer" }}>
                  {r.image && <img src={r.image} alt={r.titre} style={{ width: "100%", borderRadius: 6 }} />}
                  <p style={{ fontSize: "0.9rem", marginTop: "0.3rem" }}>{r.titre}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
