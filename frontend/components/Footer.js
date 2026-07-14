import styles from './Footer.module.css';
import { FaFacebookF, FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h2>CinéDream</h2>
          <p>Votre cinéma moderne et passionné.</p>
        </div>

        <div className={styles.info}>
          <p><FaPhoneAlt className={styles.icon} /> +216 55 555 555</p>
          <p><FaEnvelope className={styles.icon} /> contact@cinedream.tn</p>
        </div>

        <div className={styles.links}>
          <a href="#">À propos</a>
          <a href="#">Nos films</a>
          <a href="#">Horaires</a>
          <a href="#">Tarifs</a>
        </div>

        <div className={styles.social}>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaYoutube /></a>
        </div>
      </div>
      <div className={styles.copy}>
        © {new Date().getFullYear()} CinéDream - Tous droits réservés.
      </div>
    </footer>
  );
}
