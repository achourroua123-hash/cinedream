"""
generate_dataset.py
--------------------
Génère le fichier data/movies_dataset.csv utilisé pour entraîner le moteur
de recommandation (content-based filtering).

Les résumés ("description") sont rédigés de façon originale et volontairement
courts (1 phrase), afin de ne reprendre aucun texte protégé (synopsis officiels,
fiches presse, etc.). Le dataset est fourni à titre pédagogique pour ce projet.

Utilisation :
    python generate_dataset.py
"""

import csv
import os

MOVIES = [
    # (titre, genre, description, acteurs, dateSortie, prixTicket, note, duree_min, langue)
    ("Inception", "Science-Fiction", "Un voleur capable d'entrer dans les rêves doit implanter une idée dans l'esprit d'un dirigeant.", "Leonardo DiCaprio|Elliot Page|Tom Hardy", "2010-07-16", 12, 4.7, 148, "Anglais"),
    ("Interstellar", "Science-Fiction", "Un groupe d'astronautes traverse un trou de ver pour trouver une nouvelle planète habitable.", "Matthew McConaughey|Anne Hathaway", "2014-11-05", 12, 4.8, 169, "Anglais"),
    ("Dune", "Science-Fiction", "Un jeune héritier doit protéger sa famille et le peuple d'une planète désertique riche en ressources.", "Timothée Chalamet|Zendaya", "2021-10-22", 14, 4.5, 155, "Anglais"),
    ("Blade Runner 2049", "Science-Fiction", "Un policier découvre un secret qui menace de bouleverser une société déjà fragile.", "Ryan Gosling|Harrison Ford", "2017-10-06", 13, 4.4, 164, "Anglais"),
    ("The Matrix", "Science-Fiction", "Un programmeur découvre que le monde qui l'entoure est une simulation informatique.", "Keanu Reeves|Carrie-Anne Moss", "1999-03-31", 11, 4.7, 136, "Anglais"),
    ("The Batman", "Action", "Un justicier masqué traque un tueur en série qui s'attaque à l'élite d'une ville corrompue.", "Robert Pattinson|Zoë Kravitz", "2022-03-04", 13, 4.3, 176, "Anglais"),
    ("Mad Max: Fury Road", "Action", "Dans un désert post-apocalyptique, une conductrice rebelle aide des captives à fuir un tyran.", "Tom Hardy|Charlize Theron", "2015-05-15", 12, 4.6, 120, "Anglais"),
    ("John Wick", "Action", "Un ancien tueur à gages reprend les armes après une perte personnelle tragique.", "Keanu Reeves|Michael Nyqvist", "2014-10-24", 11, 4.4, 101, "Anglais"),
    ("Mission: Impossible", "Action", "Un agent secret doit déjouer un complot international mettant en péril son équipe.", "Tom Cruise|Rebecca Ferguson", "1996-05-22", 11, 4.2, 110, "Anglais"),
    ("Gladiator", "Action", "Un général trahi devient esclave puis gladiateur pour venger sa famille assassinée.", "Russell Crowe|Joaquin Phoenix", "2000-05-05", 11, 4.6, 155, "Anglais"),
    ("Titanic", "Romance", "Deux jeunes gens de classes sociales opposées vivent une histoire d'amour à bord d'un paquebot voué au naufrage.", "Leonardo DiCaprio|Kate Winslet", "1997-12-19", 10, 4.6, 195, "Anglais"),
    ("La La Land", "Romance", "Une actrice en devenir et un musicien de jazz tentent de concilier ambitions artistiques et amour.", "Ryan Gosling|Emma Stone", "2016-12-09", 10, 4.5, 128, "Anglais"),
    ("Pride and Prejudice", "Romance", "Une jeune femme au caractère affirmé voit ses préjugés mis à l'épreuve par un riche prétendant.", "Keira Knightley|Matthew Macfadyen", "2005-09-16", 9, 4.3, 129, "Anglais"),
    ("Notting Hill", "Romance", "Un libraire discret voit sa vie bouleversée par sa rencontre avec une célèbre actrice.", "Julia Roberts|Hugh Grant", "1999-05-28", 9, 4.1, 124, "Anglais"),
    ("Coco", "Animation", "Un jeune garçon passionné de musique se retrouve dans l'au-delà pour percer le secret de sa famille.", "Anthony Gonzalez|Gael García Bernal", "2017-11-22", 9, 4.9, 105, "Espagnol"),
    ("Toy Story", "Animation", "Les jouets d'une chambre d'enfant prennent vie dès que les humains ont le dos tourné.", "Tom Hanks|Tim Allen", "1995-11-22", 8, 4.6, 81, "Anglais"),
    ("Spirited Away", "Animation", "Une fillette se retrouve piégée dans un monde peuplé d'esprits après avoir suivi ses parents dans un lieu mystérieux.", "Rumi Hiiragi|Miyu Irino", "2001-07-20", 9, 4.8, 125, "Japonais"),
    ("Zootopia", "Animation", "Une jeune lapine policière enquête sur une affaire dans une ville peuplée uniquement d'animaux.", "Ginnifer Goodwin|Jason Bateman", "2016-03-04", 8, 4.5, 108, "Anglais"),
    ("The Hangover", "Comédie", "Trois amis se réveillent après un enterrement de vie de garçon sans aucun souvenir de la nuit précédente.", "Bradley Cooper|Ed Helms", "2009-06-05", 9, 4.0, 100, "Anglais"),
    ("Superbad", "Comédie", "Deux lycéens tentent tant bien que mal d'acheter de l'alcool pour une fête avant leur entrée à l'université.", "Jonah Hill|Michael Cera", "2007-08-17", 8, 3.9, 113, "Anglais"),
    ("The Grand Budapest Hotel", "Comédie", "Le concierge d'un hôtel de luxe et son jeune protégé se retrouvent mêlés à une rocambolesque affaire d'héritage.", "Ralph Fiennes|Tony Revolori", "2014-03-28", 9, 4.5, 99, "Anglais"),
    ("Intouchables", "Comédie", "Un riche tétraplégique embauche un jeune homme de banlieue comme aide à domicile, donnant naissance à une amitié improbable.", "François Cluzet|Omar Sy", "2011-11-02", 9, 4.7, 112, "Français"),
    ("Get Out", "Horreur", "Un jeune homme découvre un terrifiant secret lors d'un week-end chez les parents de sa compagne.", "Daniel Kaluuya|Allison Williams", "2017-02-24", 10, 4.4, 104, "Anglais"),
    ("A Quiet Place", "Horreur", "Une famille doit vivre dans un silence absolu pour échapper à des créatures qui chassent au son.", "Emily Blunt|John Krasinski", "2018-04-06", 10, 4.3, 90, "Anglais"),
    ("Hereditary", "Horreur", "Après la mort de sa mère, une famille voit resurgir un sombre héritage aux conséquences terrifiantes.", "Toni Collette|Alex Wolff", "2018-06-08", 10, 4.2, 127, "Anglais"),
    ("The Conjuring", "Horreur", "Deux enquêteurs paranormaux viennent en aide à une famille terrorisée par une présence maléfique.", "Patrick Wilson|Vera Farmiga", "2013-07-19", 10, 4.3, 112, "Anglais"),
    ("Se7en", "Thriller", "Deux inspecteurs traquent un tueur en série qui punit ses victimes selon les sept péchés capitaux.", "Brad Pitt|Morgan Freeman", "1995-09-22", 10, 4.6, 127, "Anglais"),
    ("Gone Girl", "Thriller", "La disparition soudaine d'une femme fait basculer son mari au cœur d'une enquête médiatique impitoyable.", "Ben Affleck|Rosamund Pike", "2014-10-03", 10, 4.4, 149, "Anglais"),
    ("Prisoners", "Thriller", "Un père désespéré prend une décision radicale après l'enlèvement de sa fille et de son amie.", "Hugh Jackman|Jake Gyllenhaal", "2013-09-20", 10, 4.4, 153, "Anglais"),
    ("Shutter Island", "Thriller", "Un marshal enquête sur la disparition d'une patiente dans un hôpital psychiatrique isolé.", "Leonardo DiCaprio|Mark Ruffalo", "2010-02-19", 10, 4.5, 138, "Anglais"),
    ("The Lord of the Rings: The Fellowship of the Ring", "Fantastique", "Un jeune hobbit entreprend un périlleux voyage pour détruire un anneau maléfique.", "Elijah Wood|Ian McKellen", "2001-12-19", 12, 4.8, 178, "Anglais"),
    ("Harry Potter and the Sorcerer's Stone", "Fantastique", "Un jeune orphelin découvre qu'il est un sorcier et intègre une école de magie.", "Daniel Radcliffe|Emma Watson", "2001-11-16", 10, 4.5, 152, "Anglais"),
    ("Pan's Labyrinth", "Fantastique", "Une fillette échappe à la dureté du monde réel en plongeant dans un monde souterrain fantastique.", "Ivana Baquero|Sergi López", "2006-10-11", 10, 4.4, 118, "Espagnol"),
    ("Avatar", "Aventure", "Un ancien marine s'immerge dans le corps d'un avatar pour explorer une lune extraterrestre habitée.", "Sam Worthington|Zoe Saldaña", "2009-12-18", 13, 4.4, 162, "Anglais"),
    ("Jurassic Park", "Aventure", "Des scientifiques visitent un parc d'attractions peuplé de dinosaures ressuscités qui échappe à tout contrôle.", "Sam Neill|Laura Dern", "1993-06-11", 10, 4.6, 127, "Anglais"),
    ("Indiana Jones and the Last Crusade", "Aventure", "Un archéologue aventurier part à la recherche de son père disparu et du Saint Graal.", "Harrison Ford|Sean Connery", "1989-05-24", 10, 4.5, 127, "Anglais"),
    ("The Shawshank Redemption", "Drame", "Un banquier condamné à tort noue une amitié durable avec un autre détenu au fil des années.", "Tim Robbins|Morgan Freeman", "1994-09-23", 9, 4.9, 142, "Anglais"),
    ("Forrest Gump", "Drame", "Un homme au destin extraordinaire traverse plusieurs décennies de l'histoire américaine avec innocence.", "Tom Hanks|Robin Wright", "1994-07-06", 9, 4.7, 142, "Anglais"),
    ("The Pursuit of Happyness", "Drame", "Un père célibataire lutte pour offrir un avenir meilleur à son fils malgré une précarité extrême.", "Will Smith|Jaden Smith", "2006-12-15", 9, 4.5, 117, "Anglais"),
    ("Whiplash", "Drame", "Un jeune batteur ambitieux est poussé à ses limites par un professeur de musique impitoyable.", "Miles Teller|J.K. Simmons", "2014-10-10", 9, 4.6, 106, "Anglais"),
]

FIELDS = ["id", "titre", "genre", "description", "acteurs", "dateSortie", "prixTicket", "note", "duree_min", "langue"]

def main():
    out_dir = os.path.join(os.path.dirname(__file__), "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "movies_dataset.csv")

    with open(out_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(FIELDS)
        for i, m in enumerate(MOVIES, start=1):
            titre, genre, description, acteurs, dateSortie, prix, note, duree, langue = m
            writer.writerow([i, titre, genre, description, acteurs, dateSortie, prix, note, duree, langue])

    print(f"✅ Dataset généré : {out_path} ({len(MOVIES)} films)")

if __name__ == "__main__":
    main()
