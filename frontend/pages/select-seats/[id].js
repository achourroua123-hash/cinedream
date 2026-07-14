import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import { userAtom } from "../../atoms/authAtoms";
import styles from "../../styles/SeatSelection.module.css";

export default function SelectSeats() {
  const router = useRouter();
  const { id } = router.query;
  const [film, setFilm] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seance, setSeance] = useState(""); // BUGFIX: séance jamais choisie explicitement avant
  const [isLoading, setIsLoading] = useState(false);
  const [user] = useAtom(userAtom);

  useEffect(() => {
    if (!id) return;

    const fetchFilmDetails = async () => {
      try {
        const res = await fetch(`/api/films/${id}`);
        const data = await res.json();
        setFilm(data);
        if (data?.horaires?.length) setSeance(data.horaires[0]);
      } catch (error) {
        console.error("Erreur lors de la récupération des détails du film", error);
      }
    };

    fetchFilmDetails();
  }, [id]);

  const handleSeatSelect = (seat) => {
    setSelectedSeats((prevSelectedSeats) => {
      if (prevSelectedSeats.includes(seat)) {
        return prevSelectedSeats.filter((s) => s !== seat);
      } else {
        return [...prevSelectedSeats, seat];
      }
    });
  };

  const handleSubmit = async () => {
    if (selectedSeats.length === 0) {
      alert("Veuillez sélectionner au moins un siège.");
      return;
    }

    setIsLoading(true);

    const reservation = {
      filmId: id,
      nom: user?.prenom ? `${user.prenom} ${user.nom}` : "Invité",
      email: user?.email || "invite@example.com",
      titre: film.titre,
      genre: film.genre,
      dateSortie: film.dateSortie,
      horaires: film.horaires || [],
      seance,
      seats: selectedSeats,
    };

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(reservation),
      });

      const data = await res.json();

      if (res.ok) {
        router.push(`/paiement?reservationId=${data._id}`);
      } else {
        // BUGFIX: on affiche maintenant le vrai message d'erreur (ex: siège déjà pris)
        alert(data.error || "Erreur lors de la réservation");
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Une erreur est survenue lors de la réservation");
    } finally {
      setIsLoading(false);
    }
  };

  if (!film) return <div>Chargement...</div>;

  return (
    <div className={styles.container}>
      <h1>Choisissez vos sièges pour {film.titre}</h1>

      {film.horaires?.length > 0 && (
        <div className={styles.seance || ""} style={{ marginBottom: "1rem" }}>
          <label>
            Séance :{" "}
            <select value={seance} onChange={(e) => setSeance(e.target.value)}>
              {film.horaires.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className={styles.seatLayout}>
        {Array.from({ length: 5 }).map((_, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {Array.from({ length: 10 }).map((_, seatIndex) => {
              const seatNumber = `${rowIndex + 1}-${seatIndex + 1}`;
              return (
                <button
                  key={seatNumber}
                  className={`${styles.seat} ${selectedSeats.includes(seatNumber) ? styles.selected : ""}`}
                  onClick={() => handleSeatSelect(seatNumber)}
                >
                  {seatNumber}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <p>Sièges sélectionnés: {selectedSeats.join(', ')}</p>
        <p>Total: {selectedSeats.length * (film.prixTicket || 10)} TND</p>
      </div>

      <div className={styles.actions}>
        <button
          onClick={handleSubmit}
          className={styles.button}
          disabled={isLoading}
        >
          {isLoading ? 'Traitement...' : 'Confirmer la réservation'}
        </button>
      </div>
    </div>
  );
}
