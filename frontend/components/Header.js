import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../components/Header.module.css';
import { useAtom } from 'jotai';
import { userAtom } from '../atoms/authAtoms';
import Cookies from 'js-cookie';
import { FaUserAlt } from 'react-icons/fa';

const Header = () => {
  const [user, setUser] = useAtom(userAtom);
  const router = useRouter();

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      if (typeof window !== 'undefined') {
        Cookies.remove('authToken');
        localStorage.removeItem('token'); // BUGFIX: le token JWT restait en localStorage après déconnexion
      }
      router.push('/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion :', error);
      alert('Erreur lors de la déconnexion. Veuillez réessayer.');
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">🎬 CinéDream</Link>
      </div>
      <nav className={styles.nav}>
        <Link href="/" className={styles.navLink}>Accueil</Link>
        <Link href="/contact" className={styles.navLink}>Contact</Link>

        {user ? (
          <>
            <Link href="/profile" className={styles.navLink}>
              <FaUserAlt /> Mon compte
            </Link>
            <button onClick={logout} className={styles.logoutButton}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={styles.navLink}>Connexion</Link>
            <Link href="/register" className={styles.navLink}>Inscription</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
