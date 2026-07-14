# 🎬 CinéDream — Plateforme de réservation de cinéma (full-stack + IA)

Application complète de réservation de billets de cinéma, composée de
**trois briques indépendantes** :

```
cinedream/
├── frontend/     → Application Next.js (React) — interface utilisateur
├── backend/      → API REST Node.js / Express — logique métier & base de données
└── ml-service/   → Micro-service Python (Flask + scikit-learn) — recommandation de films par IA
```

Ce document est le point d'entrée du projet. Chaque dossier possède aussi son
propre `README.md` avec le détail technique.

---

## 1. Architecture générale

```
┌─────────────────┐      HTTP       ┌──────────────────────┐      HTTP      ┌──────────────────────┐
│   FRONTEND       │ ─────────────► │   BACKEND             │ ─────────────► │   ML-SERVICE          │
│   Next.js/React  │ ◄───────────── │   Node.js / Express   │ ◄───────────── │   Python / Flask       │
│   (port 3000)    │                │   (port 5000)         │                │   (port 8000)          │
└─────────────────┘                └───────────┬──────────┘                └──────────────────────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │   MongoDB        │
                                        │   (films, users, │
                                        │   réservations)   │
                                        └─────────────────┘
```

- Le **frontend** peut fonctionner **seul**, en utilisant ses propres API
  Routes Next.js (`pages/api/*`, qui parlent directement à MongoDB). C'est le
  mode par défaut, pratique pour développer/tester rapidement.
- Le **backend Node/Express** est une API REST **complète et autonome**,
  pensée pour un contexte "professionnel" où le frontend et le backend sont
  déployés séparément (ex: frontend sur Vercel, backend sur un serveur dédié).
  Pour l'utiliser, il suffit de renseigner `NEXT_PUBLIC_API_URL` dans le
  frontend (voir plus bas) — aucune autre modification n'est nécessaire.
- Le **ml-service** apporte la partie **Intelligence Artificielle** : un
  système de recommandation de films ("vous aimerez aussi...") entraîné sur un
  dataset de 40 films. Le backend (Express ou Next.js) l'appelle en HTTP ; si
  le service ML est indisponible, un repli automatique par genre prend le relais.

---

## 2. Ce qui a été corrigé dans le projet d'origine

| # | Bug | Correction |
|---|-----|------------|
| 1 | `pages/api/reservation.js` contenait un **composant React** (JSX, hooks) alors qu'il se trouvait dans `pages/api` → Next.js essaie de le traiter comme une route API et le **build plantait**. | Fichier supprimé (la fonctionnalité existait déjà, correctement, dans `pages/select-seats/[id].js`). |
| 2 | Le champ `isPaid` n'existait pas dans le schéma Mongoose `Reservation` → la mise à jour du paiement (`PUT /api/reservations/:id`) était **silencieusement ignorée**. | Champ `isPaid: Boolean` ajouté au modèle. |
| 3 | Aucune vérification des **sièges déjà réservés** : deux clients pouvaient réserver le même siège pour la même séance. | Vérification des conflits de sièges avant la création d'une réservation (retourne une erreur 409 explicite). |
| 4 | La déconnexion (`Header.js`) ne supprimait **pas le token JWT du `localStorage`** → l'utilisateur restait connecté après un rafraîchissement de page. | `localStorage.removeItem('token')` ajouté à la fonction `logout`. |
| 5 | La page d'accueil affichait une carte "Film populaire" vide quand l'API retournait une erreur 404. | Vérification de `res.ok` avant de mettre à jour l'état. |
| 6 | Le fichier de seed (`pages/api/seed.js`) ne créait que des films avec un titre et une image → pas de genre, description, prix, horaires. De nombreuses fonctionnalités (film populaire, réservation, IA) ne pouvaient pas être testées correctement. | Jeu de données de démonstration complet (genre, description, acteurs, horaires, prix, note). |
| 7 | Les routes de création de réservation n'étaient pas protégées et n'associaient jamais la réservation à l'utilisateur connecté. | Ajout d'une vérification JWT optionnelle qui lie `userId` à la réservation quand l'utilisateur est authentifié. |
| 8 | Le compteur `vues` du modèle `Film` n'était jamais incrémenté (bien que présent dans le schéma). | `GET /api/films/:id` incrémente maintenant `vues` à chaque consultation (utilisé aussi par le module IA/statistiques). |
| 9 | Pas de recherche/pagination côté serveur sur `/api/films` (tout se faisait en mémoire côté client). | Ajout de `?search=&genre=&page=&limit=`. |

---

## 3. Installation rapide (les 3 briques)

### Prérequis
- Node.js ≥ 18
- Python ≥ 3.10
- MongoDB (local ou Atlas)

### 3.1 Frontend (Next.js)

```bash
cd frontend
cp .env.example .env.local     # puis éditez MONGODB_URI / JWT_SECRET_KEY
npm install
npm run dev
```
➡ http://localhost:3000

Pour peupler la base avec des films de démonstration, visitez une fois :
`http://localhost:3000/api/seed`

### 3.2 Backend (Node.js / Express) — optionnel, pour l'architecture "pro"

```bash
cd backend
cp .env.example .env
npm install
npm run seed     # (optionnel) peuple la base
npm run dev
```
➡ http://localhost:5000

Pour que le frontend utilise ce backend au lieu de ses routes internes,
ajoutez dans `frontend/.env.local` :
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3.3 Micro-service IA (Python / Flask)

```bash
cd ml-service
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python app.py
```
➡ http://localhost:8000

Le dataset (`ml-service/data/movies_dataset.csv`, 40 films) est déjà fourni et
prêt à l'emploi ; `python generate_dataset.py` permet de le régénérer.

---

## 4. Technologies utilisées

| Domaine        | Technologies |
|----------------|--------------|
| Frontend       | Next.js 15, React 19, Jotai (state), React Hook Form + Yup, CSS Modules |
| Backend        | Node.js, Express, Mongoose, JWT, bcryptjs, Helmet, CORS, express-rate-limit |
| Base de données| MongoDB |
| IA / Machine Learning | Python, scikit-learn (TF-IDF + similarité cosinus), pandas, Flask |
| Sécurité       | Hachage bcrypt, JWT, Helmet, rate limiting |

---

## 5. Le module Intelligence Artificielle

Le micro-service `ml-service` implémente un **système de recommandation de
films par filtrage basé sur le contenu (content-based filtering)** :

1. Chaque film est décrit par un texte (genre + description + acteurs).
2. Ces textes sont transformés en vecteurs numériques avec **TF-IDF**.
3. La **similarité cosinus** entre chaque paire de films est calculée.
4. Pour un film donné, les films les plus proches dans cet espace vectoriel
   sont renvoyés comme recommandations.

Cette approche a été choisie plutôt qu'un modèle de deep learning car elle est
**rapide, explicable, et parfaitement adaptée à un dataset de taille modeste**
— un choix pragmatique et pertinent pour ce type de projet.

Sur le site, la recommandation apparaît sur la page de détail d'un film,
sous la section **"🤖 Vous aimerez peut-être aussi"**.

👉 Détails complets : [`ml-service/README.md`](./ml-service/README.md)

---

## 6. Le dataset fourni

Fichier : [`ml-service/data/movies_dataset.csv`](./ml-service/data/movies_dataset.csv)

40 films, 10 colonnes : `id, titre, genre, description, acteurs, dateSortie,
prixTicket, note, duree_min, langue`. Les résumés sont rédigés de façon
originale (une phrase courte), afin de ne reprendre aucun texte protégé
(synopsis officiels, fiches presse, etc.). 10 genres sont couverts (Action,
Science-Fiction, Drame, Comédie, Animation, Horreur, Romance, Thriller,
Fantastique, Aventure), ce qui permet au moteur de recommandation de bien
différencier les familles de films.

---

## 7. Pistes d'amélioration (roadmap)

- Générer le dataset ML directement depuis MongoDB (au lieu d'un CSV
  autonome), pour que l'IA s'entraîne sur les films réellement en base.
- Ajouter un vrai historique de visionnage par utilisateur pour passer à une
  recommandation **hybride** (contenu + filtrage collaboratif).
- Paiement réel via Stripe/PayPal (le formulaire de paiement actuel est une
  simulation pédagogique, sans traitement de carte réel).
- Interface d'administration (CRUD films) côté frontend, en s'appuyant sur les
  routes déjà protégées par le rôle `admin` côté backend.
- Tests automatisés (Jest pour le backend, pytest pour le ml-service).
- Dockerisation des 3 services avec `docker-compose.yml`.

---

## 8. Sécurité — à faire avant toute mise en production

- Remplacer `JWT_SECRET_KEY` par une valeur secrète forte et unique (ne
  jamais committer `.env`/`.env.local` — déjà exclus par `.gitignore`).
- Restreindre `CORS_ORIGIN` au(x) domaine(s) réel(s) du frontend.
- Utiliser HTTPS partout en production.
- Ajouter une validation stricte des entrées utilisateur (ex: `zod`/`yup`
  côté backend, pas seulement côté frontend).

---

## Auteur / Contexte

Projet pédagogique de réservation de cinéma, restructuré en architecture
full-stack professionnelle (frontend / backend / IA découplés) avec
corrections de bugs et documentation complète.
