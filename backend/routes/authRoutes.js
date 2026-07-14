import { Router } from "express";
import { register, login, me } from "../controllers/authController.js";
import { authRequired } from "../middlewares/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authRequired, me);
router.post("/logout", (req, res) => {
  // Stateless JWT: la déconnexion se fait côté client (suppression du token)
  res.status(200).json({ message: "Déconnexion réussie" });
});

export default router;
