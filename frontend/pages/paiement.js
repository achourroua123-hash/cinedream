import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import styles from "../styles/Paiement.module.css";

export default function Paiement() {
  const router = useRouter();
  const { reservationId } = router.query;
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: ""
  });

  const [message, setMessage] = useState("");
  const [reservation, setReservation] = useState(null);

  useEffect(() => {
    if (!reservationId) return;
  
    const fetchReservation = async () => {
      try {
        const res = await fetch(`/api/reservations/${reservationId}`);
        const data = await res.json();
        console.log("Réservation récupérée :", data);
        setReservation(data.data); // <-- c'est ici l'erreur probable
      } catch (error) {
        console.error("Erreur lors de la récupération de la réservation :", error);
      }
    };
  
    fetchReservation();
  }, [reservationId]);
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/reservations/${reservationId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isPaid: true }),
      });

      if (!res.ok) {
        throw new Error("Erreur lors de la mise à jour de la réservation");
      }

      setMessage("🎉 Paiement réussi ! Votre réservation est confirmée.");
      setTimeout(() => {
        router.push("/confirmation");
      }, 2000);
    } catch (error) {
      console.error(error);
      alert("Erreur pendant le paiement.");
    }
  };

  return (
    <div className={styles.container}>
      <h1>Paiement</h1>
      <p>Réservation ID: {reservationId}</p>

      {reservation && (
        
          <p>Prix total : <strong>{reservation.prixTotal} TND</strong></p>

        
      )}

      {message ? (
        <div className={styles.message}>{message}</div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Nom sur la carte:
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Numéro de carte:
            <input
              type="text"
              name="cardNumber"
              required
              maxLength={16}
              value={formData.cardNumber}
              onChange={handleChange}
            />
          </label>
          <label>
            Date d&apos;expiration:
            <input
              type="text"
              name="expiry"
              placeholder="MM/AA"
              required
              value={formData.expiry}
              onChange={handleChange}
            />
          </label>
          <label>
            CVV:
            <input
              type="text"
              name="cvv"
              required
              maxLength={4}
              value={formData.cvv}
              onChange={handleChange}
            />
          </label>
          <button type="submit" className={styles.button}>
            Valider le paiement
          </button>
        </form>
      )}
    </div>
  );
}
