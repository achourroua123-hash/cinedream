// pages/api/auth/login.js

import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { email, password } = req.body;

    await dbConnect(); // Assurer que la connexion à la base de données est établie

    try {
      // Vérifier si l'utilisateur existe dans la base de données
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Utilisateur non trouvé' });
      }

      // Comparer le mot de passe haché
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Mot de passe incorrect' });
      }

      // Créer un token JWT
      const token = jwt.sign({ email: user.email, _id: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });

      // Répondre avec le token et les informations de l'utilisateur
      res.status(200).json({ message: 'Connexion réussie', token, user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Erreur interne du serveur' });
    }
  } else {
    res.status(405).json({ message: 'Méthode non autorisée' });
  }
}
