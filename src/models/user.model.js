import pool from "../config/db.js";

// Create user
export const createUser = async (email, password, username) => {
  const result = await pool.query(
    "INSERT INTO users (email, password, username) VALUES ($1, $2, $3) RETURNING *",
    [email, password, username]
  );
  return result.rows[0];
};

// Find user by email
export const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

// Get all users
export const getAllUsers = async () => {
  const result = await pool.query(
    "SELECT id, email, username, role, is_active FROM users ORDER BY id DESC"
  );
  return result.rows;
};

// Toggle user active status
export const toggleUserStatus = async (id, is_active) => {
  const result = await pool.query(
    "UPDATE users SET is_active = $1 WHERE id = $2 RETURNING id, is_active",
    [is_active, id]
  );
  return result.rows[0];
};