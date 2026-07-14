"""
app.py
-------
Micro-service Flask exposant le moteur de recommandation de films (Machine Learning).

Endpoints :
- GET /                          -> statut du service
- GET /health                    -> vérifie que le service tourne
- GET /films                     -> liste les films du dataset
- GET /recommend?titre=<titre>   -> recommandations par titre
- GET /recommend/<dataset_id>    -> recommandations par identifiant dataset
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
from recommender import recommender


# Création de l'application Flask
app = Flask(__name__)

# Autoriser les appels depuis Next.js / Node.js
CORS(app)


# ==============================
# Route d'accueil
# ==============================
@app.get("/")
def home():
    return jsonify({
        "service": "CineDream ML Recommendation API",
        "status": "running",
        "port": 8000,
        "endpoints": {
            "health": "/health",
            "films": "/films",
            "recommend_by_title": "/recommend?titre=<titre>",
            "recommend_by_id": "/recommend/<dataset_id>"
        }
    })


# ==============================
# Vérification du service
# ==============================
@app.get("/health")
def health():
    return jsonify({
        "status": "ok",
        "films_charges": len(recommender.df)
    })


# ==============================
# Liste des films du dataset ML
# ==============================
@app.get("/films")
def list_films():
    return jsonify(
        recommender.df.to_dict(orient="records")
    )


# ==============================
# Recommandation par titre
# Exemple :
# /recommend?titre=Avatar
# ==============================
@app.get("/recommend")
def recommend_by_title():

    titre = request.args.get("titre")
    top_n = int(request.args.get("top_n", 5))


    if not titre:
        return jsonify({
            "error": "Le paramètre 'titre' est requis"
        }), 400


    movie_id = recommender.find_by_title_fuzzy(titre)


    if movie_id is None:
        return jsonify({
            "message": f"Aucun film trouvé pour '{titre}'",
            "recommendations": []
        }), 404


    recommendations = recommender.recommend(
        movie_id=movie_id,
        top_n=top_n
    )


    return jsonify({
        "titre_recherche": titre,
        "nombre_resultats": len(recommendations),
        "recommendations": recommendations
    })


# ==============================
# Recommandation par ID dataset
# Exemple :
# /recommend/123
# ==============================
@app.get("/recommend/<dataset_id>")
def recommend_by_id(dataset_id):

    top_n = int(request.args.get("top_n", 5))


    recommendations = recommender.recommend(
        movie_id=dataset_id,
        top_n=top_n
    )


    if recommendations is None:
        return jsonify({
            "message": f"Aucun film avec l'id '{dataset_id}'",
            "recommendations": []
        }), 404


    return jsonify({
        "id": dataset_id,
        "recommendations": recommendations
    })


# ==============================
# Lancement serveur
# ==============================
if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=8000,
        debug=True
    )