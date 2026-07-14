// lib/auth.js
// Vérifie le token JWT envoyé dans le header Authorization: Bearer <token>
// Retourne le payload décodé (ex: { _id, email }) ou null si absent/invalide.

import jwt from "jsonwebtoken";

export function getUserFromRequest(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;

  const token = authHeader.split(" ")[1];
  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET_KEY);
  } catch (err) {
    return null;
  }
}

// À utiliser en tête d'un handler pour exiger une authentification :
// const currentUser = requireAuth(req, res);
// if (!currentUser) return; // la réponse 401 a déjà été envoyée
export function requireAuth(req, res) {
  const user = getUserFromRequest(req);
  if (!user) {
    res.status(401).json({ message: "Authentification requise" });
    return null;
  }
  return user;
}
