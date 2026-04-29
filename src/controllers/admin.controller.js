import { getAllUsers, toggleUserStatus } from "../models/userModel.js";
import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
} from "../models/categoryModel.js";

// ================= USER MANAGEMENT =================

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Activate / Deactivate user
export const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const user = await toggleUserStatus(id, is_active);

    res.json({
      success: true,
      message: "User status updated",
      user
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= CATEGORY MANAGEMENT =================

// Create Category
export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const category = await createCategory(name);

    res.status(201).json({
      success: true,
      category
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Categories
export const getCategories = async (req, res) => {
  try {
    const categories = await getAllCategories();

    res.json({
      success: true,
      categories
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Category
export const editCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const category = await updateCategory(id, name);

    res.json({
      success: true,
      category
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Category
export const removeCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteCategory(id);

    res.json({
      success: true,
      message: "Category deleted"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};