# Frontend — CinéDream (Next.js)

Ceci est la partie **frontend** du projet CinéDream. Voir le
[README principal](../README.md) à la racine du projet pour la documentation
complète (architecture, backend Node/Express, module IA, dataset...).

## Démarrage rapide

```bash
cp .env.example .env.local   # puis éditez les variables
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Pour peupler la base de données avec des films de démonstration, visitez une
fois `http://localhost:3000/api/seed`.

## Variables d'environnement (`.env.local`)

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | URL de connexion MongoDB |
| `JWT_SECRET_KEY` | Clé secrète pour signer les tokens JWT |
| `NEXT_PUBLIC_API_URL` | (optionnel) URL du backend Express — laisser vide pour utiliser les routes internes `/api/*` |
| `ML_SERVICE_URL` | URL du micro-service IA de recommandation (défaut : `http://localhost:8000`) |
