import { pool } from "../config/db.js";

// Create Category
export const createCategory = async (name) => {
  const result = await pool.query(
    "INSERT INTO categories (name) VALUES ($1) RETURNING *",
    [name]
  );
  return result.rows[0];
};

// Get All Categories
export const getAllCategories = async () => {
  const result = await pool.query(
    "SELECT * FROM categories ORDER BY created_at DESC"
  );
  return result.rows;
};

// Update Category
export const updateCategory = async (id, name) => {
  const result = await pool.query(
    "UPDATE categories SET name = $1 WHERE id = $2 RETURNING *",
    [name, id]
  );
  return result.rows[0];
};

// Delete Category
export const deleteCategory = async (id) => {
  await pool.query("DELETE FROM categories WHERE id = $1", [id]);
};