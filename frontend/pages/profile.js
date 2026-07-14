import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { useRouter } from 'next/router';
import { userAtom } from '../atoms/authAtoms';
import Link from 'next/link';
import styles from '../styles/ProfilForms.module.css';

const ProfilePage = () => {
  const [user, setUser] = useAtom(userAtom);
  const [reservations, setReservations] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }

    if (user?.email) {
      const fetchReservations = async () => {
        try {
          const res = await fetch(`/api/user/reservations?email=${user.email}`);
          const data = await res.json();
          setReservations(data);
        } catch (error) {
          console.error('Erreur lors de la récupération des réservations', error);
        }
      };

      fetchReservations();
    }
  }, [router, user]);

  if (!user) return null;

  return (
    <div className={styles.profileContainer}>
      <main className={styles.profileFormContainer}>
        <h1 className={styles.title}>Page de Profil</h1>
        <p className={styles.description}>Bienvenue, {user.prenom} {user.nom} !</p>

        <h2>Vos réservations</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Titre</th>
              <th>Genre</th>
              <th>Date de sortie</th>
              <th>Horaires</th>
              <th>Siège(s)</th>
              <th>Prix</th>
            </tr>
          </thead>
          <tbody>
            {reservations.length > 0 ? (
              reservations.map((film) => (
                <tr key={film._id}>
                  <td>{film.titre}</td>
                  <td>{film.genre}</td>
                  <td>{film.dateSortie}</td>
                  <td>{film.horaires?.join(' | ')}</td>
                  <td>{film.seats?.join(', ') || '—'}</td>
                  <td><strong>{film.prixTotal} TND</strong></td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.emptyMessage}>
                  Vous n&apos;avez pas de réservations pour le moment.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <Link href="/" passHref>
          <button className={styles.button}>Réserver</button>
        </Link>
      </main>
    </div>
  );
};

export default ProfilePage;
