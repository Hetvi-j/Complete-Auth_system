import { pool } from "../config/db.js";

// Create Blog
export const createBlog = async (data) => {
  const { title, subtitle, content, thumbnail, category_id, author_id, read_time } = data;

  const result = await pool.query(
    `INSERT INTO blogs 
    (title, subtitle, content, thumbnail, category_id, author_id, read_time) 
    VALUES ($1, $2, $3, $4, $5, $6, $7) 
    RETURNING *`,
    [title, subtitle, content, thumbnail, category_id, author_id, read_time]
  );

  return result.rows[0];
};

// Get All Blogs
export const getAllBlogs = async () => {
  const result = await pool.query(`
    SELECT b.*, u.username AS author, c.name AS category,
    COUNT(bl.id) AS likes
    FROM blogs b
    LEFT JOIN users u ON b.author_id = u.id
    LEFT JOIN categories c ON b.category_id = c.id
    LEFT JOIN blog_likes bl ON b.id = bl.blog_id
    GROUP BY b.id, u.username, c.name
    ORDER BY b.created_at DESC
  `);

  return result.rows;
};

// Get Single Blog
export const getBlogById = async (id) => {
  const result = await pool.query(
    `SELECT b.*, u.username AS author, c.name AS category
     FROM blogs b
     LEFT JOIN users u ON b.author_id = u.id
     LEFT JOIN categories c ON b.category_id = c.id
     WHERE b.id = $1`,
    [id]
  );

  return result.rows[0];
};

// Increment Views
export const incrementViews = async (id) => {
  await pool.query(
    "UPDATE blogs SET views = views + 1 WHERE id = $1",
    [id]
  );
};

// Like / Unlike Blog
export const toggleLike = async (blog_id, user_id) => {
  const check = await pool.query(
    "SELECT * FROM blog_likes WHERE blog_id = $1 AND user_id = $2",
    [blog_id, user_id]
  );

  if (check.rows.length > 0) {
    // Unlike
    await pool.query(
      "DELETE FROM blog_likes WHERE blog_id = $1 AND user_id = $2",
      [blog_id, user_id]
    );
    return "unliked";
  } else {
    // Like
    await pool.query(
      "INSERT INTO blog_likes (blog_id, user_id) VALUES ($1, $2)",
      [blog_id, user_id]
    );
    return "liked";
  }
};

// Get My Blogs
export const getMyBlogs = async (user_id) => {
  const result = await pool.query(
    "SELECT * FROM blogs WHERE author_id = $1 ORDER BY created_at DESC",
    [user_id]
  );
  return result.rows;
};

// Update Blog
export const updateBlog = async (id, data = {}) => {
  const fields = [];
  const values = [];

  if ("title" in data) {
    fields.push("title=$" + (values.length + 1));
    values.push(data.title);
  }
  if ("subtitle" in data) {
    fields.push("subtitle=$" + (values.length + 1));
    values.push(data.subtitle);
  }
  if ("content" in data) {
    fields.push("content=$" + (values.length + 1));
    values.push(data.content);
  }
  if ("category_id" in data) {
    fields.push("category_id=$" + (values.length + 1));
    values.push(data.category_id);
  }
  if ("read_time" in data) {
    fields.push("read_time=$" + (values.length + 1));
    values.push(data.read_time);
  }
  if ("thumbnail" in data) {
    fields.push("thumbnail=$" + (values.length + 1));
    values.push(data.thumbnail);
  }

  if (fields.length === 0) {
    return await getBlogById(id);
  }

  const query = `UPDATE blogs SET ${fields.join(", ")} WHERE id=$${values.length + 1} RETURNING *`;
  const result = await pool.query(query, [...values, id]);

  return result.rows[0];
};

// Delete Blog
export const deleteBlog = async (id) => {
  await pool.query("DELETE FROM blogs WHERE id = $1", [id]);
};