import express from "express";
import {
  getUsers,
  updateUserStatus,
  addCategory,
  getCategories,
  editCategory,
  removeCategory
} from "../controllers/admin.controller.js";

import { authMiddleware, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// ================= USERS =================

// Get all users
router.get("/users", authMiddleware, isAdmin, getUsers);

// Activate / Deactivate
router.patch("/users/:id", authMiddleware, isAdmin, updateUserStatus);


// ================= CATEGORIES =================

// Create
router.post("/categories", authMiddleware, isAdmin, addCategory);

// Read
router.get("/categories", authMiddleware, isAdmin, getCategories);

// Update
router.put("/categories/:id", authMiddleware, isAdmin, editCategory);

// Delete
router.delete("/categories/:id", authMiddleware, isAdmin, removeCategory);

export default router;