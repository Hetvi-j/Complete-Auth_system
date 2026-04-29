import express from "express";
import {
  createBlog,
  getAllBlogs,
  getSingleBlog,
  likeBlog,
  getMyBlogs,
  updateBlog,
  deleteBlog
} from "../controllers/blog.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createBlog);
router.get("/", getAllBlogs);
router.get("/my", authMiddleware, getMyBlogs);
router.get("/:id", getSingleBlog);
router.post("/:id/like", authMiddleware, likeBlog);
router.put("/:id", authMiddleware, updateBlog);
router.delete("/:id", authMiddleware, deleteBlog);

export default router;