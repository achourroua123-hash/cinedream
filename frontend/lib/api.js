// lib/api.js
// Petit helper central pour construire les URLs d'appel API.
//
// Par défaut (NEXT_PUBLIC_API_URL vide), le front appelle ses propres
// routes /api/* (API Routes Next.js, qui restent pleinement fonctionnelles).
//
// Si NEXT_PUBLIC_API_URL est défini (ex: http://localhost:5000/api),
// le front peut appeler directement le backend Node/Express séparé
// fourni dans /backend, sans changer le reste du code.

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

export function apiUrl(path) {
  if (!path.startsWith("/")) path = "/" + path;
  return `${BASE_URL}${path.startsWith("/api") ? path : `/api${path}`}`;
}

export function authHeaders() {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetch(path, options = {}) {
  const res = await fetch(apiUrl(path), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {}),
    },
  });
  return res;
}
