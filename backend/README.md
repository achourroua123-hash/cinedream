# 🎬 CinéDream — Backend API (Node.js / Express)

API REST professionnelle, indépendante du frontend Next.js, qui gère
l'authentification, les films et les réservations. Fournie en complément
des API Routes internes de Next.js (les deux sont compatibles et
interchangeables grâce à `NEXT_PUBLIC_API_URL` côté frontend).

## Stack

- **Express** — serveur HTTP / routing
- **Mongoose / MongoDB** — base de données
- **JWT** (`jsonwebtoken`) — authentification stateless
- **bcryptjs** — hachage des mots de passe
- **helmet**, **cors**, **express-rate-limit** — sécurité de base
- **morgan** — logs des requêtes HTTP

## Structure

```
backend/
├── server.js               # point d'entrée
├── config/db.js            # connexion MongoDB
├── models/                 # User, Film, Reservation (Mongoose)
├── controllers/             # logique métier
├── routes/                  # définition des endpoints
├── middlewares/
│   ├── auth.js              # vérification JWT (authRequired / authOptional / adminRequired)
│   └── errorHandler.js
└── utils/seed.js            # peuple la base avec des films de démonstration
```

## Installation

```bash
cd backend
cp .env.example .env      # puis éditez MONGODB_URI / JWT_SECRET_KEY
npm install
npm run seed               # (optionnel) insère des films de démo
npm run dev                 # démarre le serveur avec nodemon sur http://localhost:5000
```

## Endpoints principaux

| Méthode | Route                          | Auth       | Description                          |
|---------|---------------------------------|------------|---------------------------------------|
| POST    | `/api/auth/register`            | -          | Créer un compte                       |
| POST    | `/api/auth/login`                | -          | Se connecter (retourne un JWT)        |
| GET     | `/api/auth/me`                   | requise    | Profil de l'utilisateur connecté      |
| GET     | `/api/films`                     | -          | Liste des films (`?search=&genre=`)   |
| GET     | `/api/films/populaire`           | -          | Film le plus réservé (24h)            |
| GET     | `/api/films/:id`                 | -          | Détail d'un film (incrémente les vues)|
| POST    | `/api/films`                     | admin      | Créer un film                          |
| PUT     | `/api/films/:id`                 | admin      | Modifier un film                       |
| DELETE  | `/api/films/:id`                 | admin      | Supprimer un film                      |
| POST    | `/api/reservations`               | optionnelle| Créer une réservation (vérifie les sièges déjà pris) |
| GET     | `/api/reservations/:id`           | -          | Détail d'une réservation               |
| PUT     | `/api/reservations/:id`           | -          | Marquer une réservation comme payée    |
| GET     | `/api/user/reservations?email=`  | -          | Réservations d'un utilisateur          |
| GET     | `/api/recommendations/:id`        | -          | Recommandations IA (proxy vers ml-service) |

## Sécurité / corrections apportées par rapport à la version Next.js d'origine

- Vérification des **sièges déjà réservés** avant de créer une réservation (409 si conflit).
- Le champ `isPaid` est maintenant bien défini dans le schéma Mongoose (il était
  absent, donc le paiement n'était jamais persisté).
- Auth JWT centralisée dans un middleware réutilisable, avec un rôle `admin`
  pour protéger la gestion des films (CRUD).
- `helmet`, `cors` restreint à l'origine du frontend, et `express-rate-limit`
  pour limiter les abus.
