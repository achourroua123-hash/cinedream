import dbConnect from '../../../lib/dbConnect';
import Reservation from '../../../models/Reservation';

export default async function handler(req, res) {
  await dbConnect();

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: 'ID de réservation manquant',
    });
  }

  try {
    switch (req.method) {
      case 'GET': {
        const reservation = await Reservation.findById(id);
        if (!reservation) {
          return res.status(404).json({
            success: false,
            message: 'Réservation non trouvée',
          });
        }
        return res.status(200).json({ success: true, data: reservation });
      }

      case 'PUT': {
        // BUGFIX: le champ isPaid n'existait pas dans le schéma Mongoose,
        // la mise à jour était donc silencieusement ignorée. Corrigé dans models/Reservation.js
        const updatedReservation = await Reservation.findByIdAndUpdate(
          id,
          { isPaid: true },
          { new: true }
        );
        if (!updatedReservation) {
          return res.status(404).json({ success: false, message: 'Réservation non trouvée' });
        }
        return res.status(200).json({ success: true, data: updatedReservation });
      }

      default:
        res.setHeader('Allow', ['GET', 'PUT']);
        return res.status(405).json({
          success: false,
          message: `Method ${req.method} not allowed`,
        });
    }
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message,
    });
  }
}
