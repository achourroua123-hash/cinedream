"""
recommender.py
----------------
Module de Machine Learning : système de recommandation "content-based filtering".

Principe :
1. Chaque film est représenté par un texte combinant son genre, sa description
   et ses acteurs.
2. On vectorise ces textes avec TF-IDF (Term Frequency - Inverse Document Frequency).
3. On calcule la similarité cosinus entre tous les films.
4. Pour un film donné, on retourne les N films les plus proches dans cet espace vectoriel.

C'est une technique classique et légère de ML (pas de deep learning nécessaire),
idéale pour un système de recommandation de films avec un dataset de taille modeste.
"""

import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "movies_dataset.csv")


class MovieRecommender:
    def __init__(self, data_path: str = DATA_PATH):
        self.data_path = data_path
        self.df = None
        self.similarity_matrix = None
        self._load_and_train()

    def _load_and_train(self):
        self.df = pd.read_csv(self.data_path)
        self.df["acteurs"] = self.df["acteurs"].fillna("")
        self.df["description"] = self.df["description"].fillna("")
        self.df["genre"] = self.df["genre"].fillna("")

        # "Soupe de features" : on répète le genre pour lui donner plus de poids
        self.df["contenu"] = (
            (self.df["genre"] + " ") * 3
            + self.df["description"]
            + " "
            + self.df["acteurs"].str.replace("|", " ", regex=False)
        )

        vectorizer = TfidfVectorizer(stop_words=None)
        tfidf_matrix = vectorizer.fit_transform(self.df["contenu"])
        self.similarity_matrix = cosine_similarity(tfidf_matrix)

    def _find_index(self, movie_id=None, titre=None):
        if movie_id is not None:
            matches = self.df.index[self.df["id"].astype(str) == str(movie_id)]
            if len(matches):
                return matches[0]
        if titre is not None:
            matches = self.df.index[self.df["titre"].str.lower() == titre.lower()]
            if len(matches):
                return matches[0]
        return None

    def recommend(self, movie_id=None, titre=None, top_n: int = 5):
        idx = self._find_index(movie_id=movie_id, titre=titre)
        if idx is None:
            return None

        scores = list(enumerate(self.similarity_matrix[idx]))
        scores = sorted(scores, key=lambda x: x[1], reverse=True)
        # on exclut le film lui-même (toujours en tête avec un score de 1.0)
        scores = [s for s in scores if s[0] != idx][:top_n]

        results = []
        for i, score in scores:
            row = self.df.iloc[i]
            results.append(
                {
                    "id": str(row["id"]),
                    "titre": row["titre"],
                    "genre": row["genre"],
                    "description": row["description"],
                    "note": float(row["note"]),
                    "similarity": round(float(score), 4),
                }
            )
        return results

    def find_by_title_fuzzy(self, titre: str):
        """Recherche approximative par titre (utile quand l'ID Mongo ne correspond
        pas à un id du dataset local, ex: pour une démo hors base réelle)."""
        matches = self.df[self.df["titre"].str.lower().str.contains(titre.lower(), na=False)]
        if len(matches):
            return matches.iloc[0]["id"]
        return None


# Instance unique chargée au démarrage du service (voir app.py)
recommender = MovieRecommender()
