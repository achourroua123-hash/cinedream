// pages/register.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Link from 'next/link';

const schema = yup.object().shape({
  nom: yup.string().required("Le nom est requis"),
  prenom: yup.string().required("Le prénom est requis"),
  email: yup.string().email("Email invalide").required("L'email est requis"),
  password: yup.string().min(6, "Mot de passe min. 6 caractères").required("Mot de passe requis"),
});

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");

    const res = await fetch('/api/auth/register', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      router.push('/login');
    } else {
      const result = await res.json();
      setError(result.message || "Erreur à l'inscription");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Inscription</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Nom" {...register("nom")} />
        <p style={{ color: 'red' }}>{errors.nom?.message}</p>

        <input type="text" placeholder="Prénom" {...register("prenom")} />
        <p style={{ color: 'red' }}>{errors.prenom?.message}</p>

        <input type="email" placeholder="Email" {...register("email")} />
        <p style={{ color: 'red' }}>{errors.email?.message}</p>

        <input type="password" placeholder="Mot de passe" {...register("password")} />
        <p style={{ color: 'red' }}>{errors.password?.message}</p>

        <button type="submit" disabled={loading}>
          {loading ? 'Chargement...' : 'S’inscrire'}
        </button>
      </form>
      <p>Déjà un compte ? <Link href="/login">Se connecter</Link></p>
    </div>
  );
}
