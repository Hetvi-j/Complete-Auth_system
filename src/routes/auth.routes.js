import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { register , login , verifyEmail , forgotPassword , resetPassword , logout } from "../controllers/auth.controller.js";
import { refreshToken } from "../controllers/refresh.controller.js";
const router = express.Router();

router.post("/register",register);
router.post("/login", login);
router.post("/refresh", refreshToken);
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/logout", logout);

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user
  });
});

export default router;

