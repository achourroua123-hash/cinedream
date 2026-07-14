export function notFound(req, res, next) {
  res.status(404).json({ message: `Route non trouvée: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Erreur interne du serveur",
  });
}
