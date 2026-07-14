#  CineDream
## Plateforme intelligente de recommandation de films basée sur l'Intelligence Artificielle

---

#  Présentation du projet

**CineDream** est une plateforme web intelligente permettant aux utilisateurs de découvrir, rechercher et obtenir des recommandations personnalisées de films.

L'objectif principal du projet est de proposer une expérience utilisateur moderne combinant :

- Une interface web intuitive
- Une gestion complète des films
- Une base de données centralisée
- Une API REST permettant la communication entre les services
- Un système de recommandation intelligent basé sur le Machine Learning


Le projet est développé selon une architecture moderne composée de trois grandes parties :

```
                 Utilisateur
                     |
                     |
              Frontend Next.js
                     |
                     |
              Backend API REST
                     |
          ---------------------
          |                   |
       MongoDB          Service IA Flask
                            |
                    Machine Learning
```

---

#  Objectifs du projet

Les objectifs principaux de CineDream sont :

- Faciliter la recherche et la découverte de films
- Fournir des recommandations personnalisées
- Exploiter l'intelligence artificielle pour améliorer l'expérience utilisateur
- Mettre en place une architecture Full Stack moderne
- Assurer une communication efficace entre Frontend, Backend et IA


---

# Architecture générale

Le projet est divisé en trois modules principaux :

```
CineDream
│
├── frontend
│
├── backend
│
└── ml-service
```

---

#  Frontend - Application Web

## Technologies utilisées

- Next.js 15
- React.js
- JavaScript / TypeScript
- Tailwind CSS
- Axios
- Next Router


## Rôle du Frontend

Le frontend représente l'interface utilisateur.

Il permet :

- L'inscription et connexion des utilisateurs
- La navigation dans l'application
- L'affichage des films
- La recherche
- L'affichage des détails d'un film
- L'affichage des recommandations IA
- La gestion des favoris


## Pages principales

###  Page d'accueil

Affichage :

- Films populaires
- Films recommandés
- Films récents
- Catégories


###  Recherche

Permet :

- Recherche par titre
- Recherche par genre
- Filtrage des films


###  Détails d'un film

Affiche :

- Titre
- Image
- Description
- Genre
- Date de sortie
- Note
- Films similaires


###  Espace utilisateur

Fonctionnalités :

- Profil utilisateur
- Favoris
- Historique
- Recommandations personnalisées


---

#  Backend - API REST

## Technologies utilisées

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT


## Rôle du Backend

Le backend assure :

- La logique métier
- La gestion des utilisateurs
- La communication avec MongoDB
- La gestion des films
- L'authentification
- La communication avec le service IA


---

# API disponibles

## Authentification

### Inscription

```
POST /api/auth/register
```

Permet de créer un nouveau compte.


### Connexion

```
POST /api/auth/login
```

Retourne un token JWT.


---

## Films

### Obtenir tous les films

```
GET /api/films
```


### Films populaires

```
GET /api/films/populaire
```


### Détails d'un film

```
GET /api/films/:id
```


### Ajouter un film

```
POST /api/films
```


### Modifier un film

```
PUT /api/films/:id
```


### Supprimer un film

```
DELETE /api/films/:id
```


---

#  Base de données MongoDB

## Choix de MongoDB

MongoDB est utilisé car :

- Structure flexible
- Adapté aux applications modernes
- Gestion facile des données complexes
- Bonne intégration avec Node.js


---

# Structure de la base de données


## Collection Users

Stocke les informations utilisateurs.


Exemple :

```json
{
 "_id": "12345",
 "name": "User",
 "email": "user@gmail.com",
 "password": "hashed_password",
 "role": "user",
 "favorites": []
}
```


Champs :

| Champ | Type | Description |
|-|-|-|
| _id | ObjectId | Identifiant unique |
| name | String | Nom utilisateur |
| email | String | Email |
| password | String | Mot de passe crypté |
| role | String | user/admin |
| favorites | Array | Films favoris |


---

# Collection Films


Stocke les informations des films.


Exemple :

```json
{
"title":"Interstellar",
"genre":["Science Fiction"],
"year":2014,
"rating":8.7,
"description":"Film de science fiction",
"poster":"image.jpg"
}
```


Champs :

| Champ | Type | Description |
|-|-|-|
| title | String | Nom du film |
| description | String | Résumé |
| genre | Array | Genres |
| year | Number | Année |
| rating | Number | Note |
| poster | String | Affiche |


---

# Collection Ratings


Stocke les évaluations utilisateurs.


```json
{
"userId":"123",
"filmId":"456",
"rating":5
}
```


---

# Collection Favorites


Stocke les films favoris.


```json
{
"userId":"123",
"filmId":"456"
}
```


---

# Partie Intelligence Artificielle (Machine Learning)


## Objectif

La partie IA permet de recommander des films adaptés aux préférences des utilisateurs.


Le système analyse les caractéristiques des films afin de trouver les films similaires.


---

# Technologies IA utilisées

- Python
- Flask
- Pandas
- NumPy
- Scikit-learn


---

# Fonctionnement du système de recommandation


## Étape 1 : Collecte des données

Les données utilisées :

- Titre
- Genre
- Description
- Note
- Catégorie


---

## Étape 2 : Prétraitement


Les données sont nettoyées :

- Suppression des valeurs manquantes
- Normalisation
- Transformation des textes


---

## Étape 3 : Extraction des caractéristiques


Le texte des films est transformé en vecteurs numériques grâce à :

```
TF-IDF Vectorizer
```


Cela permet au modèle de comparer les films.


---

## Étape 4 : Calcul de similarité


Le modèle utilise :

```
Cosine Similarity
```


pour mesurer la ressemblance entre les films.


Exemple :

```
Film A
 |
 | Similarité 90%
 |
Film B
```


Le système retourne les films ayant le score de similarité le plus élevé.


---

# Service ML Flask


Le service IA fonctionne indépendamment.


Structure :

```
ml-service

│
├── app.py
│
├── model.py
│
├── recommender.py
│
├── dataset/
│
└── requirements.txt
```


---

# API Machine Learning


## Obtenir des recommandations


```
GET /recommend/:movie_id
```


Retour :

```json
[
 {
  "title":"Film similaire",
  "similarity":0.92
 }
]
```


---

#  Communication entre les modules


## Flux général


1. L'utilisateur ouvre CineDream

↓

2. Le Frontend demande les films au Backend

↓

3. Le Backend récupère les données MongoDB

↓

4. Le Backend demande des recommandations au service IA

↓

5. Le service IA analyse les données

↓

6. Les recommandations sont retournées à l'utilisateur


---

#  Organisation complète du projet


```
CineDream

│
├── frontend
│
│   ├── pages
│   ├── components
│   ├── public
│   ├── styles
│   ├── models
│   └── package.json
│
│
├── backend
│
│   ├── routes
│   ├── controllers
│   ├── models
│   ├── middleware
│   ├── config
│   └── server.js
│
│
└── ml-service
    │
    ├── app.py
    ├── recommender.py
    ├── model.py
    ├── dataset
    └── requirements.txt
```

---

#  Installation du projet


## Pré-requis

Installer :

- Node.js
- npm
- Python 3
- MongoDB


---

# Installation Frontend


```bash
cd frontend

npm install

npm run dev
```


Disponible :

```
http://localhost:3000
```


---

# Installation Backend


```bash
cd backend

npm install

npm run dev
```


API :

```
http://localhost:5000
```


---

# Installation Service IA


```bash
cd ml-service

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py
```


Service :

```
http://localhost:5001
```


---

# Variables d'environnement


## Frontend

`.env.local`

```
MONGODB_URI=your_database_url
NEXT_PUBLIC_API_URL=http://localhost:5000
```


## Backend

`.env`

```
PORT=5000

MONGODB_URI=your_database_url

JWT_SECRET=secret_key
```


---

#  Sécurité

Le projet utilise :

- JWT Authentication
- Hashage des mots de passe
- Validation des données
- Variables d'environnement
- Protection des routes


---

#  Améliorations futures

Possibilités d'évolution :

- Deep Learning pour recommandations avancées
- Système de chat intelligent
- Application mobile
- Notifications personnalisées
- Historique avancé
- Analyse comportementale utilisateur


---

#  Auteur

Projet réalisé dans le cadre d'un projet Full Stack & Intelligence Artificielle.



