# 🤖 CinéDream — Module IA de recommandation (ml-service)

Micro-service **Python / Flask** qui apporte la brique **Intelligence
Artificielle / Machine Learning** du projet CinéDream : un système de
recommandation de films basé sur le **content-based filtering**.

## Comment ça marche ?

1. Chaque film du dataset (`data/movies_dataset.csv`) est transformé en un
   texte combinant son **genre**, sa **description** et ses **acteurs**.
2. Ce texte est vectorisé avec **TF-IDF** (`TfidfVectorizer` de scikit-learn),
   qui transforme chaque film en vecteur numérique reflétant l'importance
   des mots qui le composent.
3. On calcule la **similarité cosinus** entre tous les films : plus deux
   films ont des mots-clés proches (mêmes genres, thèmes, acteurs...), plus
   leur score de similarité est élevé.
4. Pour un film donné, le service renvoie les *N* films les plus proches.

C'est une technique de Machine Learning classique (pas de deep learning),
choisie parce qu'elle est rapide, explicable et parfaitement adaptée à un
dataset de taille modeste — exactement le cas d'un projet étudiant/vitrine.

## Installation

```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate       # Windows : venv\Scripts\activate
pip install -r requirements.txt
```

## Regénérer le dataset (optionnel)

Le dataset est déjà fourni dans `data/movies_dataset.csv` (40 films). Pour le
régénérer (ou l'étendre) :

```bash
python generate_dataset.py
```

## Lancer le service

```bash
python app.py
```

Le service démarre sur **http://localhost:8000**.

## Endpoints

| Méthode | Route                        | Description                                        |
|---------|------------------------------|----------------------------------------------------|
| GET     | `/health`                    | Vérifie que le service tourne                       |
| GET     | `/films`                     | Liste tous les films du dataset ML                  |
| GET     | `/recommend?titre=Inception` | Recommandations à partir d'un **titre** de film     |
| GET     | `/recommend/<id>`            | Recommandations à partir d'un **id** du dataset     |

Exemple :

```bash
curl "http://localhost:8000/recommend?titre=Inception&top_n=5"
```

```json
{
  "titre_recherche": "Inception",
  "recommendations": [
    { "titre": "Dune", "genre": "Science-Fiction", "similarity": 0.4364, "note": 4.5, "id": "3" },
    { "titre": "Blade Runner 2049", "genre": "Science-Fiction", "similarity": 0.4313, "note": 4.4, "id": "4" }
  ]
}
```

## Pourquoi interroger par titre et non par ID Mongo ?

Le backend Node.js/Express et les API Routes Next.js stockent les films dans
**MongoDB** avec des `ObjectId`. Ce micro-service ML fonctionne, lui, sur son
**propre dataset autonome** (`movies_dataset.csv`), indépendant de la base de
données de production. Le pont entre les deux se fait donc via le **titre du
film** : le backend va chercher le film en base, récupère son titre, puis
interroge le micro-service ML avec ce titre.

Dans un contexte réel de production, on pourrait fusionner les deux
(dataset ML alimenté directement depuis MongoDB), ce qui est proposé comme
piste d'amélioration dans le README principal du projet.

## Fichiers

```
ml-service/
├── app.py                 # API Flask (les routes)
├── recommender.py         # Le moteur ML (TF-IDF + similarité cosinus)
├── generate_dataset.py    # Script qui génère le dataset CSV
├── requirements.txt
└── data/
    └── movies_dataset.csv # Le dataset (40 films, 10 colonnes)
```
